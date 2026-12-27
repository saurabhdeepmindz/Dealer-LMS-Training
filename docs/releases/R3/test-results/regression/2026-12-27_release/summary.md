# Release regression gate, release R3, 27 Dec 2026

R3 holds Sprint S05 and Sprint S06 and closes the foundation. The backend suite is run whole, so it also holds the tests of R1 and R2. The run is the same as the closing run of S06; the logs are copied here.

| Check | Result |
|---|---|
| `npm test` (back end) | 276 files, 2117 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S06 (the 1569 tests of R1, R2 and S05) | all 1567 distinct names present and passed (missing 0), see `sprints/S06/test-results/regression/2026-12-27_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 7 files, 72 tests passed |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | 0 errors |
| Security (`S`) tests | R3: 7 (S05) + 31 (S06) = 38, all pass; with the 56 of R1 and R2: 94 of 94 pass |

Not run: Semgrep (decision L-38), Docker, terraform validate and plan, Jenkins, a real database, cache, key service, mail or text message provider, a browser, `next build`, the wiring of the customer app module.

Proposed: go, owner decides. The go or no-go is the decision of the owner; see `RELEASE.md` and the open owner items in `sprints/S06/DECISIONS-LOG.md`.
