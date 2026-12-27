# Release R4

**Version 0.1** · 27 Dec 2026 · Draft, sprint S07 closed, sprint S08 planned · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R4 is the second part of the first customer epic, EPIC-CUS-01 (welcome, registration, consent and code sign-in). S07 saves the customer's language on the profile (back end, one story); S08 builds the four customer screens of the epic (welcome, registration, consent text, code sign-in). R4 is the first release with screens (4), so a client UAT week follows it (release plan section 5.1). S07 is built and closed; S08 is planned (PRD, TASKS and DECISIONS-LOG written) and closes the release.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S07 | US-CUS01-006 | EPIC-CUS-01 | 5 | built and closed 27 Dec 2026 (`sprints/S07/PRD.md`, `TASKS.md`: 7 tasks, `test-results/summary.md`) |
| S08 | US-CUS01-007, US-CUS01-008, US-CUS01-009, US-CUS01-010 | EPIC-CUS-01 | 47 | planned 27 Dec 2026 (`sprints/S08/PRD.md`, `TASKS.md`: 50 tasks, `DECISIONS-LOG.md`) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS01-006 Platform saves the customer's language | 006-BE-01 to 006-BE-05 | S07 |
| US-CUS01-007 Customer sees the welcome screen and chooses how to start | 007-FE-01 to 007-FE-22 | S08 |
| US-CUS01-008 Customer registers with name, number and agreement | 008-FE-01 to 008-FE-10 | S08 |
| US-CUS01-009 Customer reads what the programme keeps and chooses | 009-FE-01 to 009-FE-06 | S08 |
| US-CUS01-010 Customer enters the code and signs in | 010-FE-01 to 010-FE-09 | S08 |



## 3. Client UAT

R4 has four screens (S08). The client UAT week follows S08. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S07 | 276 files, 2117 tests pass; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0; tsc 0 errors (`sprints/S07/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S07 | 281 files, 2150 tests pass, 0 skipped, all 2115 distinct earlier test names present (33 new tests); e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (`sprints/S07/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R4) | blank until the release closes (S08) | |
| Security (`S`) tests of R4 | S07 adds none (the story has no security criterion of its own); 94 carried forward and passing | |
| UX fidelity | not applicable in S07 (no screen); S08 adds the line | |

## 5. Go / no-go

Not decided. R4 closes with S08. S07 result: closed and green (2150 backend, 72 front-end and 1 e2e tests pass). Not run: Semgrep, a real database, cache, key service, a browser, Docker. Open owner items are in `sprints/S07/DECISIONS-LOG.md`.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R3: `docs/releases/R3/RELEASE.md`
- Sprint S07: `sprints/S07/PRD.md`, `sprints/S07/TASKS.md`, `sprints/S07/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
