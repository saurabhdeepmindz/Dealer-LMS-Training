# Release R6

**Version 0.1** · 28 Dec 2026 · Draft, sprint S11 closed 28 Dec 2026, sprint S12 planned 28 Dec 2026 · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R6 builds the certificate back end of EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) in S11 and the menu and programme back end in S12 (EPIC-CUS-02 menu screens, EPIC-CUS-03 programme and phase switch). S11 builds five back-end stories: the platform issues the certificate once with a serial number and a signed code, gives the customer's certificate or the not-yet-earned state, gives a signed time-limited address of the PDF, gives the share text, picture and public check link, and a background job makes the PDF and the share image once. S12 builds four stories: the programme definition (API-PRG-01, US-CUS03-001), the later-phase module switch (US-CUS03-007), the menu screen CUS-20 (US-CUS02-007) and the idle notice CUS-21 (US-CUS02-008); it has 30 cards (19 back end, 11 front end) and closes R6 with the release gate. R6 has screens in S12 (the menu, release plan section 5.1), so a client UAT week follows R6.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S11 | US-CUS07-001, US-CUS07-002, US-CUS07-003, US-CUS07-004, US-CUS07-011 | EPIC-CUS-07 | 40 (back end 40) | closed 28 Dec 2026 (`sprints/S11/PRD.md`, `TASKS.md`: 42 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`) |
| S12 | US-CUS02-007, US-CUS02-008, US-CUS03-001, US-CUS03-007 | EPIC-CUS-02, EPIC-CUS-03 | 30 | planned 28 Dec 2026 (`sprints/S12/PRD.md`, `TASKS.md`: 32 tasks, `DECISIONS-LOG.md`) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS07-001 Platform issues the Safety Ready certificate once, with a serial number and a signed code | 001-BE-01 to 001-BE-17 | S11 |
| US-CUS07-002 Platform gives the customer's certificate or the not-yet-earned state | 002-BE-01 to 002-BE-10 | S11 |
| US-CUS07-003 Platform gives a signed, time-limited address of the certificate PDF | 003-BE-01 to 003-BE-05 | S11 |
| US-CUS07-004 Platform gives the share text, picture and public check link | 004-BE-01 to 004-BE-03 | S11 |
| US-CUS07-011 Background job makes the certificate PDF and the share image once | 011-BE-01 to 011-BE-05 | S11 |
| US-CUS03-001 Platform serves the programme: stages, parts and order, the same for every customer | 001-BE-01 to 001-BE-15 | S12 |
| US-CUS03-007 Platform keeps later-phase modules switched off in the MVP and ready for later | 007-BE-01 to 007-BE-03, 007-IN-01 | S12 |
| US-CUS02-007 Customer opens the menu and chooses language, progress, certificate or exit | 007-FE-01 to 007-FE-07 | S12 |
| US-CUS02-008 Customer is asked "Are you still there?" before the session ends | 008-FE-01 to 008-FE-04 | S12 |

## 3. Client UAT

R6 has two screens (S12: CUS-20 Menu and CUS-21 Are you still there?). The client UAT week follows S12; the screens are judged against HF-CUS-20-menu.html and HF-CUS-21-are-you-still-there.html. Date: to be set by the owner.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S11 | 318 files, 2435 back-end tests, 1 e2e, 66 files and 726 front-end tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both) (`sprints/S11/test-results/regression/2026-12-28_baseline/`) | 28 Dec 2026 |
| Closing regression of S11 | 359 files, 2695 back-end tests (260 new, 0 skipped; run twice, both 2695 of 2695), 1 e2e, 66 files and 726 front-end tests pass; every baseline test is present by name; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (both) (`sprints/S11/test-results/regression/2026-12-28_closing/`; the first run's 3 failures and their fix are in `sprints/S11/test-results/summary.md`) | 28 Dec 2026 |
| Baseline of S12 | planned: the closing run of S11 (2695 back-end tests, 726 front-end tests) is the figure to keep green | |
| Release regression (all earlier releases and the sprints of R6) | blank until S12 closes | |
| Security (`S`) tests of R6 | S11: 26 of 26 new `S` tests pass; project total 125 + 26 = 151 (the total of R6 is final when S12 closes) | 28 Dec 2026 |

## 5. Go / no-go

Blank until S12 closes R6. Pipeline steps are not marked done.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R5: `docs/releases/R5/RELEASE.md`
- Sprint S11: `sprints/S11/PRD.md`, `sprints/S11/TASKS.md`, `sprints/S11/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
