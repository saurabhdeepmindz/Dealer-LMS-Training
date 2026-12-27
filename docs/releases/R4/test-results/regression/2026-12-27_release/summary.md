# Release regression gate, release R4, 27 Dec 2026

R4 holds Sprint S07 (language saved on the profile) and Sprint S08 (the four customer screens) and closes the first customer epic. The back-end suite is run whole, so it also holds the tests of R1, R2 and R3; the front-end suite holds the tests of S04 and S08. The run is the closing run of S08; the logs are copied here (`sprints/S08/test-results/regression/2026-12-27_closing/`).

| Check | Result |
|---|---|
| `npm test` (back end) | 281 files, 2150 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S08 (the 2150 tests of R1 to R3 and S07) | all 2148 distinct names present and passed (missing 0), see `sprints/S08/test-results/regression/2026-12-27_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 51 files, 568 tests passed (72 before S08; 496 new) |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | back end 0 errors; front end 0 errors |
| Security (`S`) tests | R4: S07 adds none, S08 adds 6 (TC-CUS01-007-S01, 008-S01, 008-S02, 009-S01, 010-S01, 010-S02), all pass; with the 94 of R1 to R3: 100 of 100 pass |
| Test cases of S08 | 83 of 83 case ids are present by name and pass (J 35, E 35, S 6, C 7) |
| UX fidelity | markup of every state of the four HF pages is checked (classes and texts); the pixel comparison at 390 px and 1440 px was not run (no browser) |

Not run: Semgrep (decision L-38), Docker, terraform validate and plan, Jenkins, a real database, cache, key service, mail or text message provider, a browser (Playwright, screenshots), `next build`, the Nest module that wires the customer controllers (the screens and the real server were not run together).

Proposed: go, owner decides. The go or no-go is the decision of the owner; see `RELEASE.md` and the open owner items in `sprints/S08/DECISIONS-LOG.md`. A client UAT week follows R4 (date to be set by the owner).
