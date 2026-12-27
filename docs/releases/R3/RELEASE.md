# Release R3

**Version 0.2** · 27 Dec 2026 · Release gate run · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R3 is the last part of the foundation (S05) and the first customer epic (S06). S05 builds the staff sign-in strength of the security baseline and the tenant resolver with the readiness check of a new tenant, which closes the foundation (platform security classes and tenant resolver, S01 to S05, R1 to R3; see the plan section 1.1). S06 (customer epic EPIC-CUS-01, back end: welcome entry, consent, registration, one-time code, session start and code delivery) closes the release and the foundation; its papers are in `sprints/S06/`.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S05 | US-PLT01-009, US-PLT02-003 | EPIC-PLT-01, EPIC-PLT-02 | 26 | built and closed 27 Dec 2026 (`sprints/S05/PRD.md`, `TASKS.md`: 30 tasks, `test-results/summary.md`) |
| S06 | US-CUS01-001, US-CUS01-002, US-CUS01-003, US-CUS01-004, US-CUS01-005, US-CUS01-011 | EPIC-CUS-01 | 75 | built and closed 27 Dec 2026 (`sprints/S06/PRD.md`, `TASKS.md`: 83 tasks, `test-results/summary.md`) |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-PLT01-009 Platform locks an account after repeated failures and keeps staff passwords and the second step strong | 009-BE-01 to 009-BE-14 | S05 |
| US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only | 003-BE-01 to 003-BE-12 | S05 |
| US-CUS01-001 Platform opens the welcome entry from a dealer QR code | 001-BE-01 to 001-BE-14 | S06 |
| US-CUS01-002 Platform serves the consent notice and keeps the withdrawal of a choice | 002-BE-01 to 002-BE-15 | S06 |
| US-CUS01-003 Platform registers a customer with name, number and consent | 003-BE-01 to 003-BE-15 | S06 |
| US-CUS01-004 Platform sends a one-time code to a registered number | 004-BE-01 to 004-BE-12, 004-IN-01 | S06 |
| US-CUS01-005 Platform checks the code and starts the customer session | 005-BE-01 to 005-BE-11 | S06 |
| US-CUS01-011 Text message provider delivers the one-time code | 011-BE-01 to 011-BE-06, 011-IN-01 | S06 |

## 3. Client UAT

R3 has no screen in S05 and S06 (the customer screens are built from S08). The client UAT week is decided when S06 is planned. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S05 (the 1330 backend and 72 front-end tests of R1 and R2) | 159 files, 1330 tests pass; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0 (`sprints/S05/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S05 | 191 files, 1569 tests pass, 0 skipped, all 1330 earlier tests present by name; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (`sprints/S05/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Baseline of S06 | 191 files, 1569 tests pass; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0 (`sprints/S06/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S06 | 276 files, 2117 tests pass, 0 skipped, all 1567 distinct earlier test names present (548 new tests); e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both, allow-list empty); audit 0; tsc 0 errors (`sprints/S06/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R3) | same run as the closing of S06: 276 files, 2117 tests pass, 0 skipped; e2e 1; front end 72; structure pass; audit 0; tsc 0 (`test-results/regression/2026-12-27_release/summary.md`) | 27 Dec 2026 |
| Security (`S`) tests of R3 | 7 of 7 pass in S05 (TC-PLT01-009-S01 to S05, TC-PLT02-003-S01, S02); 63 with the 56 of R1 and R2 (`sprints/S05/test-results/summary.md`); S06 adds 31 (3, 6, 5, 5, 9, 3), all pass; 94 in all (`sprints/S06/test-results/summary.md`) | 27 Dec 2026 |
| UX fidelity | not applicable in S05 and S06 (no screen) | |

## 5. Go / no-go

Release gate run on 27 Dec 2026. Result: proposed: go, owner decides. All 2117 backend, 72 front-end and 1 e2e tests pass, the 94 `S` tests pass, the structure check, the audit and the type check are clean. Not run: Semgrep, a real database, cache, key service, mail and text message provider, a browser, Docker, terraform, `next build`; the customer app module is not wired yet. Open owner items are in `sprints/S06/DECISIONS-LOG.md`. UAT week: to be set by the owner.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R2: `docs/releases/R2/RELEASE.md`
- Sprint S05: `sprints/S05/PRD.md`, `sprints/S05/TASKS.md`, `sprints/S05/DECISIONS-LOG.md`
- Sprint S06: `sprints/S06/PRD.md`, `sprints/S06/TASKS.md`, `sprints/S06/DECISIONS-LOG.md`
- Release gate: `test-results/regression/2026-12-27_release/summary.md`
- Test results maps: `docs/modules/PLT/test-results-index/INDEX.md`, `docs/modules/CUS/test-results-index/INDEX.md`
