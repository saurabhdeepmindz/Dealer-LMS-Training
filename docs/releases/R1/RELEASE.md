# Release R1

**Version 0.1** · 27 Dec 2026 · Draft · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R1 is the first two sprints of the foundation (platform security classes that CUS-01 reuses). The foundation is wider than one release (S01 to S05, R1 to R3); see the plan section 1.1.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S01 | US-PLT01-011, US-PLT01-013, US-PLT01-007 | EPIC-PLT-01 | 24 | closed 27 Dec 2026: 170 tests green, S tests 9 of 9 |
| S02 | US-PLT01-014, US-PLT01-016, US-PLT01-015 | EPIC-PLT-01 | 29 | built and closed 27 Dec 2026 (all 35 tasks); 501 tests green |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-PLT01-011 Platform keeps sensitive values out of responses and logs and never leaks failure detail | 011-BE-01, 011-BE-02, 011-BE-03, 011-BE-04, 011-BE-05, 011-BE-06, 011-BE-07, 011-BE-08, 011-IN-01 | S01 |
| US-PLT01-013 Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan | 013-BE-01, 013-IN-01, 013-IN-02, 013-IN-03, 013-IN-04, 013-IN-05 | S01 |
| US-PLT01-007 Platform limits oversized and too frequent requests and refuses when a security check fails | 007-BE-01, 007-BE-02, 007-BE-03, 007-BE-04, 007-BE-05, 007-BE-06, 007-BE-07, 007-BE-08, 007-IN-01 | S01 |
| US-PLT01-014 Platform starts only with valid secure settings and runs with encryption and least rights | 014-BE-01, 014-BE-02, 014-BE-03, 014-BE-04, 014-BE-05, 014-BE-06, 014-IN-01, 014-IN-02, 014-IN-03, 014-IN-04, 014-IN-05 | S02 |
| US-PLT01-016 Platform calls outside systems only at configured addresses and fails safely when they are slow | 016-BE-01, 016-BE-02, 016-BE-03, 016-BE-04, 016-BE-05, 016-BE-06, 016-BE-07, 016-IN-01 | S02 |
| US-PLT01-015 The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases (moved into the foundation by the owner) | 015-IN-01 to 015-IN-10 | S02 |

## 3. Client UAT

R1 has no screen. The client UAT week does not apply; the release regression gate does. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S01 (scaffold suites) | green: 1 test, e2e 1, structure pass | 27 Dec 2026 |
| Closing regression of S01 | green: 28 files, 170 tests, e2e 1, structure pass, audit 0 | 27 Dec 2026 |
| Baseline of S02 (the 170 tests of S01) | green: 28 files, 170 tests, e2e 1, structure pass (`sprints/S02/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S02 | green: 59 files, 501 tests (the 170 of S01 still pass, 0 skipped), e2e 1 of 1, structure pass, audit 0 (`sprints/S02/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R1) | green: 59 files, 502 tests, 0 failed, 0 skipped, 0 todo; e2e 1 of 1; `lint:structure` pass; `npm audit --omit=dev` 0 vulnerabilities; `tsc --noEmit` 0 errors for the whole project; dependency audit, lock file check, environment check and log scan pass (`test-results/regression/2026-12-27_release/`). There is no earlier release; R1 is the first. | 27 Dec 2026 |
| Security (`S`) tests of R1: 9 from S01 plus 16 of S02 (25 in all) | 25 of 25 pass (S01: 9 of 9; S02: 16 of 16: 014 6, 016 3, 015 7) | 27 Dec 2026 |
| UX fidelity | not applicable (no screen) | |

The release run has one test more than the S02 closing run (502 against 501): while running the release gate the log scan flagged a test title of the S01 log ("class token: a consumer ...") as a logged value. The scan now skips vitest result lines (test titles are source code) and one test covers it; the 170 tests of S01 and the 331 of S02 all still pass.

Not run and not claimed: Semgrep (decision L-38), `terraform validate` and `plan`, Docker builds, gitleaks and Jenkins (no binary or server here); the files for these are checked by specs that read them. Open points are listed in `sprints/S02/test-results/summary.md`.

## 5. Go / no-go

Ready for UAT / go: proposed: go, owner decides. The figures above are green and nothing is blocked by the gate. R1 has no screen, so the client UAT week does not apply to it as a screen review; the owner decides go or no-go and the release regression is the evidence. UAT week: to be set.

A failure of the release gate blocks the next release until it is fixed or the owner accepts it in writing.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Sprint S01: `sprints/S01/PRD.md`, `sprints/S01/TASKS.md`
- Sprint S02: `sprints/S02/PRD.md`, `sprints/S02/TASKS.md`
- Test results map: `docs/modules/PLT/test-results-index/INDEX.md`
