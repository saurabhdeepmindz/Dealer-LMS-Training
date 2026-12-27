# Test results index · module CUS

Map only: the results live with the sprint (`docs/releases/R<n>/sprints/S<nn>/test-results/`) and the release. Written at the close of S07 on 27 Dec 2026. Dates: UAT week to be set by the owner.

| Release | Sprint | Stories | Test cases (new) | Carried forward | Results folder | Status |
|---|---|---|---|---|---|---|
| R3 | S06 | US-CUS01-001, US-CUS01-002, US-CUS01-003, US-CUS01-004, US-CUS01-005, US-CUS01-011 | TC-CUS01-001-S01..S03, 002-S01..S06, 003-S01..S05, 004-S01..S05, 005-S01..S09, 011-S01..S03 (31 `S` tests), with the J, P, C and E tests of the stories | 1569 pass (191 files; 548 new tests in 85 new files; 2117 in 276 files, 0 skipped); front end 72 pass (7 files); e2e 1 pass; structure check pass (both); audit 0; tsc 0 errors | `docs/releases/R3/sprints/S06/test-results/` | closed 27 Dec 2026; the 31 `S` tests pass (94 for R1 to R3); Semgrep, a real database, cache, key service, mail and text message provider, a browser and `next build` not run |
| R4 | S07 | US-CUS01-006 | TC-CUS01-006-J01, P01, C10 (no `S` test: the story has none), with the unit tests of the five cards | 2117 pass | `docs/releases/R4/sprints/S07/test-results/` | closed 27 Dec 2026; 2150 pass (281 files; 33 new tests in 5 new files, 0 skipped); front end 72 pass; e2e 1 pass; structure check pass (both); audit 0; tsc 0 errors; 94 `S` tests still pass; Semgrep, a real database, cache, browser not run |

Release gate of R3 (27 Dec 2026): `docs/releases/R3/test-results/regression/2026-12-27_release/`; 2117 tests green, 0 skipped, S tests 94 of 94; proposed: go, owner decides; UAT week to be set.
