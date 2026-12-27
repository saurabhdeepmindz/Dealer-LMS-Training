# Baseline of S11 (28 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 318 files, 2435 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 66 files, 726 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end pass (allow-list empty), front end pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 0 errors |

Equals the closing run of S10 (318 files, 2435 tests; 66 files, 726 tests; the test names are identical). The copied S11 pseudo-code holds no spec, so no test was added. Run with `regression/run-set.sh`.
