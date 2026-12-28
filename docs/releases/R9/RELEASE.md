# Release R9

**Version 0.1** · 28 Dec 2026 · Draft, sprints S17 and S17.5 built and closed, sprint S18 not yet planned · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R9 builds the back end of the quiz of EPIC-CUS-06 (Assessment) and the stage completion screen of EPIC-CUS-03, and opens the conversation window of EPIC-CUS-04 (platform side only). S17 builds five back-end stories of EPIC-CUS-06: the quiz introduction (US-CUS06-001, API-ASM-01), the draw and start of an attempt (US-CUS06-002, API-ASM-02), the server-side scoring with the certificate on a pass (US-CUS06-005, API-ASM-05), the result and the lessons to look at again (US-CUS06-006, API-ASM-06) and the tenant quiz settings, tries rule and question bank rules (US-CUS06-007); it has 46 cards (all back end; oversize, accepted in decision D2 of the release plan). S18 builds the screen where the customer sees the stage complete and moves to the next stage (US-CUS03-011) and the platform side of the conversation window and the question lists of EPIC-CUS-04 (US-CUS04-001, US-CUS04-002); it has 27 cards. The chat itself is a separate code base and is not built here.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S17 | US-CUS06-001, US-CUS06-002, US-CUS06-005, US-CUS06-006, US-CUS06-007 | EPIC-CUS-06 | 46 (back end 46) | built and closed 28 Dec 2026: `sprints/S17/PRD.md`, `TASKS.md`: 48 tasks, `DECISIONS-LOG.md` |
| S17.5 | Defect fixes only: `DEF-CUS-001` to `DEF-CUS-032` | - | 45 tasks | built and closed 28 Dec 2026: `sprints/S17.5/PRD.md`, `TASKS.md`: 45 tasks, `S31-review/DECISIONS.md` |
| S18 | US-CUS03-011, US-CUS04-001, US-CUS04-002 | EPIC-CUS-03, EPIC-CUS-04 | 27 | planned 28 Dec 2026, not started: `sprints/S18/PRD.md`, `TASKS.md`: 32 tasks, `DECISIONS-LOG.md` |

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

R9 has one screen (the stage completion screen of US-CUS03-011, in S18); S17 has none. The client UAT week follows S18; the screens to judge are listed when S18 is planned. UAT week: to be set by the owner.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S17 | back end 433 files, 3317 tests; front end 117 files, 1292 tests; e2e 1; lint, audit and tsc clean | 28 Dec 2026 |
| Closing of S17 | back end 479 files, 3638 tests (+321), run twice, same names, none missing; front end 117 files, 1292 tests; e2e 1; lint:structure, npm audit (0) and tsc clean; `sprints/S17/test-results/summary.md` | 28 Dec 2026 |
| Closing of S17.5 | back end 479 files, 3639 tests; e2e 1; front end 117 files, 1292 tests; 48 browser checks; build, Storybook build, type checks and structure checks pass; npm audit 0 (runtime dependencies); Semgrep 0 on the changed source files; front-end lint: 60 errors, as many as before the last fixes; `sprints/S17.5/test-results/regression/2026-12-28_closing-018-032/` | 28 Dec 2026 |
| UX fidelity of the screens built so far (S31) | 11 screens, 11 passed, with the exclusions the owner accepted; `sprints/S17.5/test-results/ux/2026-12-28_after-018-032/SUMMARY.md` | 28 Dec 2026 |
| Baseline of S18, closing of S18, release regression, `S` tests of R9, UX fidelity | to be filled in S18 (S18 closes R9) | |

## 5. Go / no-go

To be written at the release gate of S18.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R8: `docs/releases/R8/RELEASE.md`
- Sprint S17: `sprints/S17/PRD.md`, `sprints/S17/TASKS.md`, `sprints/S17/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
