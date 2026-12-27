# Release R2

**Version 0.1** · 27 Dec 2026 · Draft · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R2 is the next two sprints of the foundation (platform security classes that CUS-01 reuses): S03 builds access, tenant isolation, status steps, transaction and outbox, secrets and tokens, sessions and the audit trail; S04 builds input checks, output encoding and file checks. The foundation is wider than one release (S01 to S05, R1 to R3); see the plan section 1.1.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S03 | US-PLT01-001, US-PLT01-005, US-PLT01-006, US-PLT01-008, US-PLT01-010, US-PLT01-012 | EPIC-PLT-01 | 67 | built and closed 27 Dec 2026 (1007 tests pass) |
| S04 | US-PLT01-002, US-PLT01-003, US-PLT01-004 | EPIC-PLT-01 | 26 | built and closed 27 Dec 2026 (`sprints/S04/PRD.md`, `TASKS.md`: 31 tasks, `test-results/summary.md`) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-PLT01-001 Platform refuses callers without the right, and keeps every tenant's records apart | 001-BE-01 to 001-BE-18 | S03 |
| US-PLT01-005 Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow | 005-BE-01 to 005-BE-07, 005-IN-01, 005-IN-02 | S03 |
| US-PLT01-006 Platform keeps a multi-step action all-or-nothing and releases side effects only after commit | 006-BE-01 to 006-BE-08 | S03 |
| US-PLT01-008 Platform stores secrets as salted hashes and makes every token from a secure random source | 008-BE-01 to 008-BE-09, 008-IN-01 | S03 |
| US-PLT01-010 Platform ends sessions on time, rotates refresh values and ends every session in one shared way | 010-BE-01 to 010-BE-12 | S03 |
| US-PLT01-012 Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change | 012-BE-01 to 012-BE-10 | S03 |
| US-PLT01-002 Platform accepts only well-formed input and treats hostile text as plain text | 002-BE-01 to 002-BE-07, 002-IN-01 | S04 |
| US-PLT01-003 Platform shows text as text and sends the project's browser protections with every response | 003-BE-01, 003-BE-02, 003-FE-01 to 003-FE-06 | S04 |
| US-PLT01-004 Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature | 004-BE-01 to 004-BE-10 | S04 |

## 3. Client UAT

R2 has no screen. The client UAT week does not apply; the release regression gate does. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S03 (the 502 tests of R1) | 59 files, 502 tests pass; e2e 1 pass; structure check pass (`sprints/S03/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S03 | 137 files, 1007 tests pass, 0 skipped; e2e 1 pass; structure check pass; audit 0; tsc 0 errors (`sprints/S03/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Baseline of S04 | 137 files, 1007 tests pass; e2e 1 pass; structure check pass (back end and front end); audit 0 (`sprints/S04/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S04 | 159 files, 1330 tests pass, 0 skipped, all 1007 earlier tests present by name; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0; tsc 0 errors (`sprints/S04/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R2) | same set as the closing run of S04: 1330 backend tests (R1, S03 and S04) and 72 front-end tests pass; Semgrep, a real database or S3, a browser and `next build` not run (`test-results/regression/2026-12-27_release/summary.md`) | 27 Dec 2026 |
| Security (`S`) tests of R2 | 18 of 18 pass in S03 and 13 of 13 in S04: 31 for R2, 56 with the 25 of R1 (`sprints/S04/test-results/summary.md`) | 27 Dec 2026 |
| UX fidelity | not applicable (no screen) | |

## 5. Go / no-go

Ready for UAT / go: blank. The owner decides go or no-go when the release gate has run. UAT week: to be set.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R1: `docs/releases/R1/RELEASE.md`
- Sprint S03: `sprints/S03/PRD.md`, `sprints/S03/TASKS.md`, `sprints/S03/DECISIONS-LOG.md`
- Sprint S04: `sprints/S04/PRD.md`, `sprints/S04/TASKS.md`, `sprints/S04/DECISIONS-LOG.md`
- Test results map: `docs/modules/PLT/test-results-index/INDEX.md`
