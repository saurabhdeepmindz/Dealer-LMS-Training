# Release regression gate, release R2, 27 Dec 2026

R2 holds Sprint S03 and Sprint S04. The backend suite is run whole, so it also holds the tests of R1 (Sprint S01 and the earlier work). The run is the same as the closing run of S04; the logs are copied here.

| Check | Result |
|---|---|
| `npm test` (back end) | 159 files, 1330 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S04 (the 1007 tests of R1 and S03) | all present and passed (missing 0), see `sprints/S04/test-results/regression/2026-12-27_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 7 files, 72 tests passed |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | 0 errors |
| Security (`S`) tests | R2: 18 (S03) + 13 (S04) = 31, all pass; with the 25 of R1: 56 of 56 pass |

Not run: Semgrep (decision L-38), Docker, terraform, Jenkins, a real database or S3, a browser, `next build`. Go or no-go is the decision of the owner; see `RELEASE.md`.
