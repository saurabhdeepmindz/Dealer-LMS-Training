# Baseline of S08 (27 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 281 files, 2150 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`: 2150 lines, 2148 distinct) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 7 files, 72 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end pass (allow-list empty), front end pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 27 errors, all in the copied pseudo-code skeletons of S08 (each card turns one into code); none in built files |

Equals the closing run of S07. The copied S08 pseudo-code holds no spec, so no test was added.
