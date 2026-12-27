# Baseline run, Sprint S04 (release R2), 27 Dec 2026

Run in `source-code/backend` (and the structure check in `source-code/frontend`) after `/prd` copied the S04 pseudo-code and before any S04 code was written.

| Command | Result | Tests |
|---|---|---|
| `npm test` (`vitest run`) | pass, exit 0 | 137 files, 1007 tests passed, 0 skipped |
| `npm run test:e2e` | pass, exit 0 | 1 file, 1 test passed |
| `npm run lint:structure` (back end) | pass, exit 0 | 0 violations, allow-list empty |
| `npm run lint:structure` (front end) | pass, exit 0 | 0 violations, 1 listed in `structure-allowlist.json` (F2, `OutputEncoder`, owner: card 003-FE-01) |
| `npm audit --omit=dev` | pass | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | not clean | errors only in the copied pseudo-code skeletons (first one stops at `validation-failed.exception.ts`, a pseudo-code line that is not valid TypeScript); each card replaces its skeleton, as in S03 |

This equals the closing run of S03 (137 files, 1007 tests). Includes the 43 security (`S`) tests of S01 to S03. `test-names.txt` lists the 1007 test names (file and full name) used for the by-name comparison at the close. Logs: `npm-test.log`, `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-audit.log`, `tsc.log`.
