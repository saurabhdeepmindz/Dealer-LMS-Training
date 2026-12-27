# Release R1

**Version 0.1** · 27 Dec 2026 · Draft · Dates: to be set at sprint planning. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R1 is the first two sprints of the foundation (platform security classes that CUS-01 reuses). The foundation is wider than one release (S01 to S05, R1 to R3); see the plan section 1.1.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S01 | US-PLT01-011, US-PLT01-013, US-PLT01-007 | EPIC-PLT-01 | 24 | PRD and TASKS written; not started |
| S02 | US-PLT01-014, US-PLT01-016, US-PLT01-015 | EPIC-PLT-01 | 29 | planned, folder not made yet |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-PLT01-011 Platform keeps sensitive values out of responses and logs and never leaks failure detail | 011-BE-01, 011-BE-02, 011-BE-03, 011-BE-04, 011-BE-05, 011-BE-06, 011-BE-07, 011-BE-08, 011-IN-01 | S01 |
| US-PLT01-013 Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan | 013-BE-01, 013-IN-01, 013-IN-02, 013-IN-03, 013-IN-04, 013-IN-05 | S01 |
| US-PLT01-007 Platform limits oversized and too frequent requests and refuses when a security check fails | 007-BE-01, 007-BE-02, 007-BE-03, 007-BE-04, 007-BE-05, 007-BE-06, 007-BE-07, 007-BE-08, 007-IN-01 | S01 |
| US-PLT01-014 Secure start-up settings | planned (11 cards) | S02 |
| US-PLT01-016 Outside-call allow list | planned (8 cards) | S02 |
| US-PLT01-015 Build pipeline gates | planned (10 cards; moved into the foundation by the owner) | S02 |

## 3. Client UAT

R1 has no screen. The client UAT week does not apply; the release regression gate does. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S01 (scaffold suites) | blank until S01 runs | |
| Closing regression of S01 | blank until S01 closes | |
| Release regression (all earlier releases and the sprints of R1) | blank until the release closes (task of S02) | |
| Security (`S`) tests of R1: 9 from S01 plus those of S02 | blank | |
| UX fidelity | not applicable (no screen) | |

## 5. Go / no-go

Open. Decided when S02 closes. A failure of the release gate blocks the next release until it is fixed or the owner accepts it in writing.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Sprint S01: `sprints/S01/PRD.md`, `sprints/S01/TASKS.md`
- Test results map: `docs/modules/PLT/test-results-index/INDEX.md`
