# Baseline of S17 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 433 files and 3317 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`); one more file is listed as "No test suite found": `tests/api/assessment/answer-key-leak.spec.ts`, the copied pseudo-code of a test card (Task 44 fills it), as in S14 |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 117 files, 1292 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end: pass, allow-list empty (after `/prd` added the `database.ts` and `index.ts` skeletons of the three new repository folders); front end: pass, allow-list empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 0 errors |

Equals the closing run of S16 (433 files, 3317 tests; 117 files, 1292 tests). Run with `regression/run-set.sh`.
