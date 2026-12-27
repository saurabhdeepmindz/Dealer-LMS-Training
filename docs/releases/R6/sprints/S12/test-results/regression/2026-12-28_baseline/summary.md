# Baseline of S12 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 359 files passed and 2 files without a test (the copied pseudo-code of two test cards, "No test suite found"); 2695 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 66 files, 726 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end pass (allow-list empty), front end pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 8 errors, all in the copied S12 front-end skeletons (cards not built yet) |

Equals the closing run of S11 (359 files, 2695 tests; 66 files, 726 tests). The two files without a test are `tests/api/module-switch.api.spec.ts` and `tests/api/programme-definition.api.spec.ts`; they are filled in Tasks 19 and 18. Run with `regression/run-set.sh`.
