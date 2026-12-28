# Release regression gate, release R7, 28 Dec 2026

R7 holds Sprint S13 (stage state, unlock order, skipped tip, vehicle models) and Sprint S14 (the lesson with its tips and the stage summary). The back-end suite is run whole, so it also holds the tests of R1 to R6; the front-end suite holds the tests of S04, S08, S10 and S12 (R7 has no screen). The run is the closing run of S14; the logs are copied here (`sprints/S14/test-results/regression/2026-12-28_closing/`). The whole back-end suite was run twice at the close with the same result (3317 of 3317) and no failure in either run.

| Check | Result |
|---|---|
| `npm test` (back end) | 433 files, 3317 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S14 (the 3079 tests of R1 to R6 and S13) | all 3079 distinct names present (missing 0), see `sprints/S14/test-results/regression/2026-12-28_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 77 files, 852 tests passed; by name all 852 baseline names present |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | back end 0 errors; front end 0 errors |
| Security (`S`) tests | R7: S13 adds 11 and S14 adds 11 (003: 6, 006: 5), all pass; with the 162 of R1 to R6: 184 of 184 pass |
| Test cases of S14 | 63 of 63 case ids are present by name and pass (J 25, P 25, S 11, C 2) |
| UX fidelity | not applicable: R7 has no screen |

Not run: Semgrep (decision L-38), Docker, terraform validate and plan, Jenkins, a real database, cache, key service, file store, a browser, `next build`, the Nest module that wires the customer controllers (the real server and the new routes were not run together).

Proposed: go, owner decides. The go or no-go is the decision of the owner; see `RELEASE.md` and `sprints/S14/DECISIONS-LOG.md`. R7 has no client UAT week (no screen); the home and tip screens come in R8.
