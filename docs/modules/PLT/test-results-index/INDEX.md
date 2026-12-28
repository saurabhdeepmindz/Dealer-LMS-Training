# Test results index · module PLT

Map only: the results live with the sprint (`docs/releases/R<n>/sprints/S<nn>/test-results/`) and the release. Made by `/prd` on 27 Dec 2026. Dates: to be set at sprint planning.

| Release | Sprint | Stories | Test cases (new) | Carried forward | Results folder | Status |
|---|---|---|---|---|---|---|
| R1 | S01 | US-PLT01-011, US-PLT01-013, US-PLT01-007 | TC-PLT01-011-S01..S04, TC-PLT01-013-S01..S03, TC-PLT01-007-S01..S02 (9) | 0 | `docs/releases/R1/sprints/S01/test-results/` | closed 27 Dec 2026: 170 tests green (baseline 1), S tests 9 of 9 pass |
| R1 | S02 | US-PLT01-014, US-PLT01-016, US-PLT01-015 | TC-PLT01-014-S01..S06, TC-PLT01-016-S01..S03, TC-PLT01-015-S01..S07 (16) | 170 (S01, of which 9 `S`) | `docs/releases/R1/sprints/S02/test-results/` | closed 27 Dec 2026: 501 tests green (baseline 170, none skipped), S tests 16 of 16 pass (25 of 25 for R1) |
| R2 | S03 | US-PLT01-001, US-PLT01-005, US-PLT01-006, US-PLT01-008, US-PLT01-010, US-PLT01-012 | TC-PLT01-001-S01..S05, 005-S01..S03, 006-S01..S02, 008-S01..S02, 010-S01..S04, 012-S01..S02 (18, all pass) | 1007 pass (137 files; 502 earlier + 505 new, 0 skipped); e2e 1 pass; structure check pass; audit 0; tsc 0 errors | `docs/releases/R2/sprints/S03/test-results/` | closed 27 Dec 2026; Semgrep and a real database not run |
| R2 | S04 | US-PLT01-002, US-PLT01-003, US-PLT01-004 | TC-PLT01-002-S01..S06, 003-S01..S04, 004-S01..S03 (13) | 1330 pass (159 files; 1007 earlier + 323 new, 0 skipped); front end 72 pass (7 files); e2e 1 pass; structure check pass (both); audit 0; tsc 0 errors | `docs/releases/R2/sprints/S04/test-results/` | closed 27 Dec 2026; the 13 `S` tests pass (56 for R1 and R2); Semgrep, a real database or S3, a browser and `next build` not run |
| R3 | S05 | US-PLT01-009, US-PLT02-003 | TC-PLT01-009-S01..S05, TC-PLT02-003-S01..S02, J01..J04, P01..P04, C02 (16) | 1569 pass (191 files; 1330 earlier + 239 new, 0 skipped); front end 72 pass (7 files); e2e 1 pass; structure check pass (both); audit 0; tsc 0 errors | `docs/releases/R3/sprints/S05/test-results/` | closed 27 Dec 2026; the 7 `S` tests pass (63 for R1 to R3 so far); Semgrep, a real database, cache, key service and mail, a browser and `next build` not run |
| R10.5 | S20.1 | defects DEF-PLT-002, DEF-CUS-034 | repository and migration tests on PostgreSQL | 3826 (back end), 1329 (front end) | `docs/releases/R10.5/sprints/S20.1/test-results/` | planned 29 Dec 2026 |

Release gate of R1 (27 Dec 2026): `docs/releases/R1/test-results/regression/2026-12-27_release/`; 502 tests green, 0 skipped, S tests 25 of 25; proposed: go, owner decides; UAT week to be set.

Release gate of R3 (27 Dec 2026): `docs/releases/R3/test-results/regression/2026-12-27_release/`; 2117 tests green, 0 skipped, S tests 94 of 94 (S06 results are in `docs/modules/CUS/test-results-index/INDEX.md`); proposed: go, owner decides; UAT week to be set.

Foundation: not built before S01 (no `foundation-<date>` results exist).
