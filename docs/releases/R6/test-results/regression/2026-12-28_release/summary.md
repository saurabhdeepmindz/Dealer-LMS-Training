# Release regression gate, release R6, 28 Dec 2026

R6 holds Sprint S11 (back end of the Safety Ready certificate) and Sprint S12 (programme definition, later-phase switch, menu and idle notice). The back-end suite is run whole, so it also holds the tests of R1 to R5; the front-end suite holds the tests of S04, S08, S10 and S12. The run is the closing run of S12; the logs are copied here (`sprints/S12/test-results/regression/2026-12-28_closing/`). The whole back-end suite was run twice at the close with the same result (2814 of 2814); two earlier full runs each showed one failure of an older, chance-based test (see `sprints/S12/test-results/summary.md`).

| Check | Result |
|---|---|
| `npm test` (back end) | 378 files, 2814 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S12 (the 2695 tests of R1 to R5 and S11) | all 2693 distinct names present with their count (missing 0), see `sprints/S12/test-results/regression/2026-12-28_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 77 files, 852 tests passed (726 before S12; 126 new); by name: all 716 distinct baseline names present |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | back end 0 errors; front end 0 errors |
| Security (`S`) tests | R6: S11 adds 26, S12 adds 11 (001: 6, 007: 1, CUS02-007: 3, CUS02-008: 1), all pass; with the 125 of R1 to R5: 162 of 162 pass |
| Test cases of S12 | 78 of 78 case ids are present by name and pass (J 31, P 11, E 20, C 5, S 11) |
| UX fidelity | markup of every state of HF-CUS-20 and HF-CUS-21 is checked (classes and texts, English and Hindi); the pixel comparison at 390 px and 1440 px was not run (no browser) |

Not run: Semgrep (decision L-38), Docker, terraform validate and plan, Jenkins, a real database, cache, key service, PDF tool, file store, a browser (Playwright, screenshots), `next build`, the Nest module that wires the customer controllers (the screens and the real server were not run together).

Proposed: go, owner decides. The go or no-go is the decision of the owner; see `RELEASE.md` and `sprints/S12/DECISIONS-LOG.md`. A client UAT week follows R6 (date to be set by the owner).
