# Baseline of S09 (27 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 281 files, 2150 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`: 2150 lines, 2148 distinct) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 51 files, 568 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end pass (one B5 entry in the allow-list: the progress repository folder copied by `/prd`), front end pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 0 errors |

Equals the closing run of S08 (281 files, 2150 tests; 51 files, 568 tests). The copied S09 pseudo-code holds no spec, so no test was added.
