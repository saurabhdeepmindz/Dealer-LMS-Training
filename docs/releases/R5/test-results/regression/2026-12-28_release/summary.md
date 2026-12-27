# Release regression gate, release R5, 28 Dec 2026

R5 holds Sprint S09 (back end of the session, idle time-out, progress read) and Sprint S10 (progress save and removal, the session-ended page, the state messages and the offline queue). The back-end suite is run whole, so it also holds the tests of R1 to R4; the front-end suite holds the tests of S04, S08 and S10. The run is the closing run of S10; the logs are copied here (`sprints/S10/test-results/regression/2026-12-28_closing/`).

| Check | Result |
|---|---|
| `npm test` (back end) | 318 files, 2435 tests passed, 0 skipped, 0 failed |
| By name against the baseline of S10 (the 2351 tests of R1 to R4 and S09) | all 2349 distinct names present and passed (missing 0), see `sprints/S10/test-results/regression/2026-12-28_closing/compare-with-baseline.txt` |
| `npm run test:e2e` | 1 test passed |
| `npm run test:unit` (front end) | 66 files, 726 tests passed (568 before S10; 158 new); by name: all 566 distinct baseline names present |
| `npm run lint:structure` (back end and front end) | pass, 0 violations, allow-lists empty |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npx tsc --noEmit -p tsconfig.json` | back end 0 errors; front end 0 errors |
| Security (`S`) tests | R5: S09 adds 14, S10 adds 11 (005-S01..S05, 006-S01, 009-S01, 009-S02, 010-S01, 010-S02, 011-S01), all pass; with the 100 of R1 to R4: 125 of 125 pass |
| Test cases of S10 | 60 of 60 case ids are present by name and pass (J 23, P 6, E 17, S 11, C 3) |
| UX fidelity | markup of every state of HF-CUS-22 and of the card grid of HF-CUS-23 is checked (classes, tags and texts); the pixel comparison at 390 px and 1440 px was not run (no browser) |

Not run: Semgrep (decision L-38), Docker, terraform validate and plan, Jenkins, a real database, cache, key service, mail or text message provider, a browser (Playwright, screenshots), `next build`, the Nest module that wires the customer controllers (the screens and the real server were not run together).

Proposed: go, owner decides. The go or no-go is the decision of the owner; see `RELEASE.md` and the open owner items in `sprints/S10/DECISIONS-LOG.md`. A client UAT week follows R5 (date to be set by the owner).
