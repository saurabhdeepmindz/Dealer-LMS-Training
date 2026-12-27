# Release R3

**Version 0.1** · 27 Dec 2026 · Draft · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R3 is the last part of the foundation (S05) and the first customer epic (S06). S05 builds the staff sign-in strength of the security baseline and the tenant resolver with the readiness check of a new tenant, which closes the foundation (platform security classes and tenant resolver, S01 to S05, R1 to R3; see the plan section 1.1). S06 (customer epic EPIC-CUS-01) is not planned in the files yet: its papers are made by `/prd` when it starts.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S05 | US-PLT01-009, US-PLT02-003 | EPIC-PLT-01, EPIC-PLT-02 | 26 | built and closed 27 Dec 2026 (`sprints/S05/PRD.md`, `TASKS.md`: 30 tasks, `test-results/summary.md`) |
| S06 | EPIC-CUS-01 stories | EPIC-CUS-01 | 75 | not started (papers not yet made) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-PLT01-009 Platform locks an account after repeated failures and keeps staff passwords and the second step strong | 009-BE-01 to 009-BE-14 | S05 |
| US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only | 003-BE-01 to 003-BE-12 | S05 |

## 3. Client UAT

R3 has no screen in S05. The client UAT week is decided when S06 is planned. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S05 (the 1330 backend and 72 front-end tests of R1 and R2) | 159 files, 1330 tests pass; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0 (`sprints/S05/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S05 | 191 files, 1569 tests pass, 0 skipped, all 1330 earlier tests present by name; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (`sprints/S05/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R3) | blank until S06 closes the release | |
| Security (`S`) tests of R3 | 7 of 7 pass in S05 (TC-PLT01-009-S01 to S05, TC-PLT02-003-S01, S02); 63 with the 56 of R1 and R2 (`sprints/S05/test-results/summary.md`); S06 adds the rest | 27 Dec 2026 |
| UX fidelity | not applicable in S05 (no screen) | |

## 5. Go / no-go

Ready for UAT / go: blank. The owner decides go or no-go when the release gate has run. UAT week: to be set.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R2: `docs/releases/R2/RELEASE.md`
- Sprint S05: `sprints/S05/PRD.md`, `sprints/S05/TASKS.md`, `sprints/S05/DECISIONS-LOG.md`
- Test results map: `docs/modules/PLT/test-results-index/INDEX.md`
