# Baseline of S14 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 407 files passed and 2 files without a test (the copied pseudo-code of two test cards, "No test suite found"); 3079 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 77 files, 852 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end: the first run (`lint-structure-before-gitkeep-removed.log`) showed 1 violation of rule G5 (the folder `apps/customer-api/src/services` held a `.gitkeep` and the copied `lesson-open.service.ts`); the `.gitkeep` was deleted and the run in `lint-structure.log` passes with the allow-list empty; front end: pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 0 errors |

Equals the closing run of S13 (407 files, 3079 tests; 77 files, 852 tests). The two files without a test are `tests/api/lesson-open.api.spec.ts` and `tests/api/stage-completion.api.spec.ts`; they are filled in Tasks 25 and 26. Run with `regression/run-set.sh`.
