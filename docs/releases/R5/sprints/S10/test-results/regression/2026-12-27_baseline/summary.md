# Baseline of S10 (27 Dec 2026)

| Check | Result |
|---|---|
| `npm test` (back end) | 308 files, 2351 tests passed, 0 skipped (`npm-test.log`, names in `test-names.txt`) |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 51 files, 568 tests passed (names in `test-names-frontend.txt`) |
| `npm run lint:structure` | back end pass (allow-list empty), front end pass |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit` (back end) | 0 errors |
| `tsc --noEmit` (front end) | 5 errors, all in the pseudo-code skeletons copied by `/prd` for S10 (the cards turn them into code) |

Equals the closing run of S09 (308 files, 2351 tests; 51 files, 568 tests). The copied S10 pseudo-code holds no spec, so no test was added.
