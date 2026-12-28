# Baseline of S15 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 433 files, 3317 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`); S15 has no back-end card and the pseudo-code that `/prd` copied is front end only |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 77 files, 852 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end: pass, allow-list empty; front end: pass, allow-list empty (after `/prd` added the seven `index.ts` skeletons of the new component folders and deleted the `.gitkeep` of the folders `components`, `hooks` and `types` of the programme feature) |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 2 errors, both in the copied skeleton of the home route (`src/app/(customer)/home/page.tsx`, `function default()` is not valid code); it is replaced in Task 17 (`tsc-frontend.log`) |

Equals the closing run of S14 (433 files, 3317 tests; 77 files, 852 tests). Run with `regression/run-set.sh`.
