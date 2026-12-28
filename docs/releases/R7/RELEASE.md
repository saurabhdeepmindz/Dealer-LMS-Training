# Release R7

**Version 0.3** · 28 Dec 2026 · Draft, sprints S13 and S14 closed, release gate run (go proposed, owner decides) · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R7 builds the back end of the learning stages of EPIC-CUS-03 (Learning: home, stages and lesson tips). S13 builds three back-end stories: the platform works out each stage's state, the next step and the unlock order (US-CUS03-002), keeps a skipped tip 'not seen' and completes a stage only when every tip is seen (US-CUS03-004), and lists the vehicle models with general tips for a model not covered (US-CUS03-005, API-PRG-05); it has 27 cards (all back end). S14 builds the lesson with its tips, pictures and clips (US-CUS03-003, API-PRG-03) and the stage completion that opens the next stage (US-CUS03-006, API-PRG-06); it has 26 cards (all back end) and closes R7. R7 has no screen (release plan section 5.1: regression gate only), so no client UAT week is needed for it.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S13 | US-CUS03-002, US-CUS03-004, US-CUS03-005 | EPIC-CUS-03 | 27 (back end 27) | closed 28 Dec 2026 (`sprints/S13/PRD.md`, `TASKS.md`: 29 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`) |
| S14 | US-CUS03-003, US-CUS03-006 | EPIC-CUS-03 | 26 (back end 26) | closed 28 Dec 2026 (`sprints/S14/PRD.md`, `TASKS.md`: 28 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS03-002 Platform works out each stage's state, the next step and the unlock order | 002-BE-01 to 002-BE-09, 002-IN-01 | S13 |
| US-CUS03-004 Platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen | 004-BE-01 to 004-BE-07, 004-IN-01 | S13 |
| US-CUS03-005 Platform lists the vehicle models and gives general tips for a model not covered | 005-BE-01 to 005-BE-08, 005-IN-01 | S13 |
| US-CUS03-003 Platform serves a lesson with its tips, pictures and clips in the customer's language | 003-BE-01 to 003-BE-16, 003-IN-01 | S14 |
| US-CUS03-006 Platform tells what a finished stage means and opens the next one | 006-BE-01 to 006-BE-08, 006-IN-01 | S14 |

## 3. Client UAT

R7 has no screen, so there is no client UAT week for it. The home screen and the tip screens come in R8 (S15 and S16).

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S13 | 378 files and 2814 back-end tests (3 files without a test, the copied pseudo-code of three test cards), 1 e2e, 77 files and 852 front-end tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both) (`sprints/S13/test-results/regression/2026-12-28_baseline/`) | 28 Dec 2026 |
| Closing regression of S13 | 407 files and 3079 back-end tests pass (265 new tests, 0 skipped; run twice, same result), 1 e2e, 77 files and 852 front-end tests pass; all baseline names present; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both) (`sprints/S13/test-results/regression/2026-12-28_closing/`) | 28 Dec 2026 |
| Baseline of S14 | 407 files and 3079 back-end tests (2 files without a test, the copied pseudo-code of two test cards), 1 e2e, 77 files and 852 front-end tests pass; structure check pass (both, allow-list empty; the `.gitkeep` of the services folder was removed); audit 0; tsc 0 errors (both) (`sprints/S14/test-results/regression/2026-12-28_baseline/`) | 28 Dec 2026 |
| Closing regression of S14 | 433 files and 3317 back-end tests pass (238 new tests, 0 skipped; run twice, both 3317 of 3317), 1 e2e, 77 files and 852 front-end tests pass; all 3079 and 852 baseline names present; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both) (`sprints/S14/test-results/regression/2026-12-28_closing/`) | 28 Dec 2026 |
| Release regression (all earlier releases and the sprints of R7) | the whole back-end suite (R1 to R7) and the front-end suite (S04, S08, S10, S12) are green: 3317 and 852 tests, 0 skipped; by name no baseline test is missing; `sprints/S14/test-results/regression/2026-12-28_release-gate/summary.md` | 28 Dec 2026 |
| Security (`S`) tests of R7 | S13 adds 11 (002: 4, 004: 4, 005: 3) and S14 adds 11 (003: 6, 006: 5), all pass; 162 carried forward; 184 in the project (`sprints/S13/test-results/security/s-tests.log`, `sprints/S14/test-results/security/s-tests.log`) | 28 Dec 2026 |
| UX fidelity | not applicable: R7 has no screen | |

## 5. Go / no-go

**Proposed: go. The owner decides.** All tests of R1 to R7 are green by name (3317 back-end, 1 e2e and 852 front-end tests, 0 skipped), the structure allow-lists are empty, the audit is clean, both type checks are clean and the 184 security tests pass. R7 has no screen, so there is no client UAT week for it. Not run, so not proved: Semgrep (decision L-38), a real database, cache, key service, file store and signing service, a browser, Docker, terraform, Jenkins, `next build`, and the Nest module that wires the new routes (`GET /api/customer/v1/programme/lessons/{lessonId}` and `GET /api/customer/v1/programme/stages/{stageId}/completion`) into the running app. Stand-ins that remain until the owner epics are built: the published lesson source (EPIC-CNT-01), the media address signing, and the quiz result (assessment epic); `StageCompletionService.complete` is built but not yet called by the progress save. Open owner items are in `sprints/S14/DECISIONS-LOG.md` and `sprints/S13/DECISIONS-LOG.md`; the main ones are the permission names and rates that are stand-ins, the answer shapes of API-PRG-03 and API-PRG-06 (the contract gives only suggestions), the 409 for a stage that is not complete (the contract lists none), the fail-closed 403 when a read fails, and the clip switch (off in the first version). Pipeline steps are not marked done.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R6: `docs/releases/R6/RELEASE.md`
- Sprint S13: `sprints/S13/PRD.md`, `sprints/S13/TASKS.md`, `sprints/S13/DECISIONS-LOG.md`
- Sprint S14: `sprints/S14/PRD.md`, `sprints/S14/TASKS.md`, `sprints/S14/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
