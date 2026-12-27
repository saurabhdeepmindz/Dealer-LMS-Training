# Baseline run, Sprint S05 (release R3), 27 Dec 2026

Run in `source-code/backend` (and the structure check and the front-end unit tests in `source-code/frontend`) after `/prd` copied the S05 pseudo-code and before any S05 code was written.

| Command | Result | Tests |
|---|---|---|
| `npm test` (`vitest run`) | pass, exit 0 | 159 files, 1330 tests passed, 0 skipped |
| `npm run test:e2e` | pass, exit 0 | 1 file, 1 test passed |
| `npm run test:unit` (front end, vitest run from the back-end install) | pass, exit 0 | 7 files, 72 tests passed |
| `npm run lint:structure` (back end) | pass, exit 0 | 0 violations, 4 listed in `structure-allowlist.json` (B5, the four repository folders of US-PLT01-009 copied with `contract.ts` only) |
| `npm run lint:structure` (front end) | pass, exit 0 | 0 violations |
| `npm audit --omit=dev` | pass | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | not clean | 22 errors, only in the copied pseudo-code skeletons; each card replaces its skeleton, as in S03 and S04 |

This equals the closing run of S04 (159 files, 1330 tests; 72 front-end tests). Includes the 56 security (`S`) tests of S01 to S04 (52 in the back end, 4 in the front end). `test-names.txt` lists the 1330 test names (file and full name) used for the by-name comparison at the close. Logs: `npm-test.log`, `npm-test-e2e.log`, `npm-test-unit-frontend.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-audit.log`, `tsc.log`.
