# Release R9

**Version 0.2** · 28 Dec 2026 · Sprints S17, S17.5 and S18 built and closed; release gate run; go / no-go waits for the owner · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R9 builds the back end of the quiz of EPIC-CUS-06 (Assessment) and the stage completion screen of EPIC-CUS-03, and opens the conversation window of EPIC-CUS-04 (platform side only). S17 builds five back-end stories of EPIC-CUS-06: the quiz introduction (US-CUS06-001, API-ASM-01), the draw and start of an attempt (US-CUS06-002, API-ASM-02), the server-side scoring with the certificate on a pass (US-CUS06-005, API-ASM-05), the result and the lessons to look at again (US-CUS06-006, API-ASM-06) and the tenant quiz settings, tries rule and question bank rules (US-CUS06-007); it has 46 cards (all back end; oversize, accepted in decision D2 of the release plan). S18 builds the screen where the customer sees the stage complete and moves to the next stage (US-CUS03-011) and the platform side of the conversation window and the question lists of EPIC-CUS-04 (US-CUS04-001, US-CUS04-002); it has 27 cards. The chat itself is a separate code base and is not built here.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S17 | US-CUS06-001, US-CUS06-002, US-CUS06-005, US-CUS06-006, US-CUS06-007 | EPIC-CUS-06 | 46 (back end 46) | built and closed 28 Dec 2026: `sprints/S17/PRD.md`, `TASKS.md`: 48 tasks, `DECISIONS-LOG.md` |
| S17.5 | Defect fixes only: `DEF-CUS-001` to `DEF-CUS-032` | - | 45 tasks | built and closed 28 Dec 2026: `sprints/S17.5/PRD.md`, `TASKS.md`: 45 tasks, `S31-review/DECISIONS.md` |
| S18 | US-CUS03-011, US-CUS04-001, US-CUS04-002 | EPIC-CUS-03, EPIC-CUS-04 | 27 | built and closed 28 Dec 2026: `sprints/S18/PRD.md`, `TASKS.md`: 32 tasks, `DECISIONS-LOG.md`, `WALKTHROUGH.md` |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS06-001 Platform gives the quiz introduction: status, number of questions, pass mark and tries | 001-BE-01 to 001-BE-05 | S17 |
| US-CUS06-002 Platform draws the questions and starts an attempt | 002-BE-01 to 002-BE-05 | S17 |
| US-CUS06-005 Platform scores the attempt once on the server and issues the certificate on a pass | 005-BE-01 to 005-BE-12 | S17 |
| US-CUS06-006 Platform returns the result and the lessons to look at again | 006-BE-01 to 006-BE-04 | S17 |
| US-CUS06-007 Platform applies the tenant's quiz settings, tries rule and question bank rules | 007-BE-01 to 007-BE-20 | S17 |
| US-CUS04-001 Platform opens the conversation window with the assistant's face, welcome and suggested questions | 001-BE-01 to 001-BE-12 and IN-01 | S18 |
| US-CUS04-002 Platform lists more questions and matching questions a few at a time | 002-BE-01 to 002-BE-05 and IN-01 | S18 |
| US-CUS03-011 Customer sees the stage complete and moves to the next stage | 011-FE-01 to 011-FE-07 and IN-01 | S18 |

**S17.5 (defect sprint, decided by the owner on 28 Dec 2026).** It ran before S18 and built no new feature; the S18 scope is unchanged. All 32 defects are closed. Defects: `docs/defects/UI-DIFFERENCES-R9-v0.1.md`, the S31 screen review in `sprints/S17.5/S31-review/` and the defect register. Left open at closing: the live consent sentence says 'the programme owner' until the tenant settings service (not built) gives the owner's name, and the owner is to confirm that wording with a legal adviser; the screens were compared on the development server, not on a production build.

## 3. Client UAT

R9 has one screen for UAT: CUS-08 Stage complete (US-CUS03-011), in three states, judged against `HF-CUS-08-stage-complete.html`. The quiz buttons on it open a "Coming soon" page until the quiz screens are built. S17 has no screen. UAT week: to be set by the owner.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S17 | back end 433 files, 3317 tests; front end 117 files, 1292 tests; e2e 1; lint, audit and tsc clean | 28 Dec 2026 |
| Closing of S17 | back end 479 files, 3638 tests (+321), run twice, same names, none missing; front end 117 files, 1292 tests; e2e 1; lint:structure, npm audit (0) and tsc clean; `sprints/S17/test-results/summary.md` | 28 Dec 2026 |
| Closing of S17.5 | back end 479 files, 3639 tests; e2e 1; front end 117 files, 1292 tests; 48 browser checks; build, Storybook build, type checks and structure checks pass; npm audit 0 (runtime dependencies); Semgrep 0 on the changed source files; front-end lint: 60 errors, as many as before the last fixes; `sprints/S17.5/test-results/regression/2026-12-28_closing-018-032/` | 28 Dec 2026 |
| UX fidelity of the screens built so far (S31) | 11 screens, 11 passed, with the exclusions the owner accepted; `sprints/S17.5/test-results/ux/2026-12-28_after-018-032/SUMMARY.md` | 28 Dec 2026 |
| Baseline of S18 | back end 3640 tests; front end 1292 (2 load timeouts, passed alone); e2e 1; 48 browser checks; audit 0; front-end type check and build failed only on the S18 skeletons | 28 Dec 2026 |
| Closing of S18 | back end 500 files, 3726 tests; e2e 1; front end 125 files, 1325 tests; 55 browser checks; every suite run twice with the same result; no test title removed or newly skipped (compared on the sources); `sprints/S18/test-results/regression/2026-12-28_closing/` | 28 Dec 2026 |
| Release regression (all earlier releases and the sprints of R9) | the same full suites, which hold the tests of R1 to R9: 3726 back-end, 1 e2e, 1325 front-end unit and 55 browser checks pass; type checks, structure checks, back-end lint, production build and Storybook build pass; npm audit 0; `test-results/regression/2026-12-28_release/` | 28 Dec 2026 |
| Security (`S`) tests of R9 | S17 names 26 cases and S18 names 6, all in the full suite and passing, with the 192 carried from R8; Semgrep on the S18 files: 0 findings; OWASP check of EPIC-CUS-03 and 04: pass | 28 Dec 2026 |
| Front-end lint | 60 errors in older files (DEF-CUS-034); none in files changed in S18. The pipeline runs `lint:structure` only, so `source-code/scripts/check.sh` fails on this | 28 Dec 2026 |
| UX fidelity of the screens built so far (S31, after S18) | 14 screen states, 14 within 0.5 % of their mock-ups, with the exclusions the owner accepted and one not yet accepted (the reviewer note on HF-CUS-08 Assessment); run on the development server; `sprints/S18/test-results/ux/2026-12-28_s31/` | 28 Dec 2026 |
| Defect trend and security defects | 28 defects with a release named are counted (6 closed ones have no release in the register); 2 open, both S4; 0 security defects; `docs/reports/defects/DEFECT-TREND-R9.md`, `docs/reports/security/SECURITY-DEFECT-REPORT-R9.md` | 28 Dec 2026 |

## 5. Go / no-go

**Proposed: go. The owner decides.** All tests of R1 to R9 pass, the audit is clean, no S1 or S2 defect is open and no security defect is recorded. Two S4 defects are open (DEF-CUS-033 logo letter, DEF-CUS-034 lint).

**Settled on 29 Dec 2026:** a request without sign-in now writes a security-log line (DEF-CUS-035, fixed in S20 on the owner's instruction). Found the same day: the front end does not use TanStack Query or Zustand as rules F8 and F9 say (DEF-CUS-036, S3, open).

Not run, so not proved: a real database, cache and server; the assistant and quiz stores, which have test stand-ins only and are not wired into the running app; Jenkins, Docker and terraform. The other decisions to confirm are in `sprints/S17/DECISIONS-LOG.md` and `sprints/S18/DECISIONS-LOG.md`.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R8: `docs/releases/R8/RELEASE.md`
- Sprint S17: `sprints/S17/PRD.md`, `sprints/S17/TASKS.md`, `sprints/S17/DECISIONS-LOG.md`
- Sprint S18: `sprints/S18/PRD.md`, `sprints/S18/TASKS.md`, `sprints/S18/DECISIONS-LOG.md`, `sprints/S18/WALKTHROUGH.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
