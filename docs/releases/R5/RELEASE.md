# Release R5

**Version 0.1** · 28 Dec 2026 · Draft, sprints S09 and S10 built and closed, proposed: go · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R5 builds the session part of the second customer epic, EPIC-CUS-02 (session, menu and system states). S09 builds four back-end stories: the session read with the idle times, the session end, the idle time-out with token renewal, and the progress read. S10 adds the progress save and removal (back end) and the three screen stories (session ended, error and empty states, offline answers). R5 has three screens (release plan section 5.1), so a client UAT week follows it. S09 and S10 are built and closed (papers in `sprints/S09/` and `sprints/S10/`); S10 closes the release.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S09 | US-CUS02-001, US-CUS02-002, US-CUS02-003, US-CUS02-004 | EPIC-CUS-02 | 27 | built and closed 27 Dec 2026 (`sprints/S09/PRD.md`, `TASKS.md`: 29 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`) |
| S10 | US-CUS02-005, US-CUS02-006, US-CUS02-009, US-CUS02-010, US-CUS02-011 | EPIC-CUS-02 | 24 (back end 10, front end 14) | built and closed 28 Dec 2026 (`sprints/S10/PRD.md`, `TASKS.md`: 26 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`); closes R5 with the release gate |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS02-001 Platform tells the screen who is signed in and the idle times | 001-BE-01 to 001-BE-06 | S09 |
| US-CUS02-002 Platform ends the session and saves progress first | 002-BE-01 to 002-BE-02 | S09 |
| US-CUS02-003 Platform ends a quiet session on its own and renews the token | 003-BE-01 to 003-BE-06 | S09 |
| US-CUS02-004 Platform returns my progress, scores and rewards on any device | 004-BE-01 to 004-BE-13 | S09 |
| US-CUS02-005 Platform saves progress after every step | 005-BE-01 to 005-BE-07 | S10 |
| US-CUS02-006 Platform removes progress after the tenant's retention period | 006-BE-01 to 006-BE-03 | S10 |
| US-CUS02-009 Customer sees that the session has ended and nothing is left on the screen | 009-FE-01 to 009-FE-05 | S10 |
| US-CUS02-010 Customer sees a clear message for every error, offline, empty and slow state | 010-FE-01 to 010-FE-05 | S10 |
| US-CUS02-011 Customer's answers are kept when offline and sent when the connection returns | 011-FE-01 to 011-FE-04 | S10 |

## 3. Client UAT

R5 has three screens (S10: Session ended, and the error, offline, empty and slow-network cards, the offline queue uses the offline card). The client UAT week follows S10. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S09 | 281 files, 2150 back-end tests, 1 e2e, 51 files and 568 front-end tests pass; structure check pass (one allow-list entry); audit 0; tsc 0 errors both (`sprints/S09/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S09 | 308 files, 2351 back-end tests pass (201 new, 0 skipped, all 2148 baseline names present); e2e 1 pass; 51 files, 568 front-end tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both); Semgrep, a real database, a browser not run (`sprints/S09/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Baseline of S10 | 308 files, 2351 back-end tests, 1 e2e, 51 files and 568 front-end tests pass; structure check pass (both); audit 0; back-end tsc 0 errors (front-end tsc 5 errors, all in the copied skeletons) (`sprints/S10/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S10 | 318 files, 2435 back-end tests pass (84 new, 0 skipped, all 2349 baseline names present); e2e 1 pass; 66 files, 726 front-end tests pass (158 new, 0 skipped, all 566 baseline names present); structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both); Semgrep, a real database, a browser not run (`sprints/S10/test-results/regression/2026-12-28_closing/`) | 28 Dec 2026 |
| Release regression (all earlier releases and the sprints of R5) | the whole back-end suite (R1 to R5) and the front-end suite (S04, S08, S10) are green: 2435 and 726 tests, 0 skipped; by name no baseline test is missing; `test-results/regression/2026-12-28_release/summary.md` | 28 Dec 2026 |
| Security (`S`) tests of R5 | S09 adds 14 (001: 3, 002: 4, 003: 3, 004: 4) and S10 adds 11 (005: 5, 006: 1, 009: 2, 010: 2, 011: 1), all pass; 100 carried forward; 125 in the project (`sprints/S09/test-results/security/s-tests.log`, `sprints/S10/test-results/security/s-tests.log`) | 28 Dec 2026 |
| UX fidelity | the markup of every state of HF-CUS-22 (main, kiosk, phone) and of the card grid of HF-CUS-23 carries the classes, tags and texts of the HF page (one difference, the icon class, was found and fixed); the pixel comparison at 390 px and 1440 px was not run (no browser); the Hindi wording needs a native check | 28 Dec 2026 |

## 5. Go / no-go

**Proposed: go. The owner decides.** All tests of R1 to R5 are green by name, the structure allow-lists are empty, the audit is clean and the 125 security tests pass. Not run, so not proved: Semgrep (decision L-38), a real database, cache and key service, a browser (the Playwright E cases, the pixel comparison, the real IndexedDB and Back button), Docker, terraform, Jenkins, `next build`, and the Nest module that wires the customer controllers (the screens and the real server were not run together). Open owner items are in `sprints/S10/DECISIONS-LOG.md` and `sprints/S09/DECISIONS-LOG.md`; the main ones are the reading of the S10 scope (five stories), the exit rule of the offline queue (open point P-8: the key is held in memory, so kept steps do not survive a reload), whether the ended page shows the first name, the Hindi wording, and the permission names and rates that are stand-ins. A client UAT week follows R5 (date to be set by the owner). Pipeline steps are not marked done.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R4: `docs/releases/R4/RELEASE.md`
- Sprint S09: `sprints/S09/PRD.md`, `sprints/S09/TASKS.md`, `sprints/S09/DECISIONS-LOG.md`
- Sprint S10: `sprints/S10/PRD.md`, `sprints/S10/TASKS.md`, `sprints/S10/DECISIONS-LOG.md`, `sprints/S10/test-results/summary.md`
- Release gate: `test-results/regression/2026-12-28_release/summary.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
