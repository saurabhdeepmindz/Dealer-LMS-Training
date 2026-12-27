# Baseline of S13 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 378 files passed and 3 files without a test (the copied pseudo-code of three test cards, "No test suite found"); 2814 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 77 files, 852 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end: the first run (`lint-structure-before-skeletons.log`) showed 2 violations of rule B5 (the repository folders `stage-state` and `tip-state` held only the copied `contract.ts`); `/prd` added a skeleton `database.ts` and `index.ts` to each folder (the cards complete them) and the run in `lint-structure.log` passes with the allow-list empty; front end: pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 0 errors |

Equals the closing run of S12 (378 files, 2814 tests; 77 files, 852 tests). The three files without a test are `tests/api/stage-lock.api.spec.ts`, `tests/api/progress-rules.api.spec.ts` and `tests/api/vehicle-model.api.spec.ts`; they are filled in Tasks 25, 26 and 27. Run with `regression/run-set.sh`.
