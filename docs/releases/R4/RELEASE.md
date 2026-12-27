# Release R4

**Version 0.1** · 27 Dec 2026 · Draft, sprints S07 and S08 closed, release gate run (proposed: go, owner decides) · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R4 is the second part of the first customer epic, EPIC-CUS-01 (welcome, registration, consent and code sign-in). S07 saves the customer's language on the profile (back end, one story); S08 builds the four customer screens of the epic (welcome, registration, consent text, code sign-in). R4 is the first release with screens (4), so a client UAT week follows it (release plan section 5.1). S07 and S08 are built and closed; S08 closed the release with the release gate (section 4).

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S07 | US-CUS01-006 | EPIC-CUS-01 | 5 | built and closed 27 Dec 2026 (`sprints/S07/PRD.md`, `TASKS.md`: 7 tasks, `test-results/summary.md`) |
| S08 | US-CUS01-007, US-CUS01-008, US-CUS01-009, US-CUS01-010 | EPIC-CUS-01 | 47 | built and closed 27 Dec 2026 (`sprints/S08/PRD.md`, `TASKS.md`: 50 tasks, `DECISIONS-LOG.md`, `test-results/summary.md`) |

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
| Baseline of S08 | 281 files, 2150 tests pass; e2e 1 pass; front end 7 files, 72 tests pass; structure check pass (both); audit 0; back-end tsc 0 errors, front-end tsc 27 errors in the copied skeletons (`sprints/S08/test-results/regression/2026-12-27_baseline/`) | 27 Dec 2026 |
| Closing regression of S08 | back end 281 files, 2150 tests pass, 0 skipped, all 2148 distinct earlier test names present (no back-end change); e2e 1 pass; front end 51 files, 568 tests pass (72 earlier names all present, 496 new in 44 new spec files); structure check pass (both, allow-list empty); audit 0; tsc 0 errors (back end and front end) (`sprints/S08/test-results/regression/2026-12-27_closing/`) | 27 Dec 2026 |
| Release regression (all earlier releases and the sprints of R4) | the whole back-end suite (R1 to R3, S07) and the whole front-end suite (S04, S08) pass: 2150 + 1 e2e + 568 tests, 0 failed, 0 skipped; structure, audit and type checks clean (`test-results/regression/2026-12-27_release/`) | 27 Dec 2026 |
| Security (`S`) tests of R4 | S07 adds none; S08 adds 6 (TC-CUS01-007-S01, 008-S01, 008-S02, 009-S01, 010-S01, 010-S02), all pass; with the 94 of R1 to R3: 100 of 100 pass (`sprints/S08/test-results/security/s-tests.log`) | 27 Dec 2026 |
| UX fidelity | the markup of every state of the four HF pages (10 states, English and Hindi) carries the classes and texts of the HF page; the known differences are in `sprints/S08/DECISIONS-LOG.md`; the pixel comparison at 390 px and 1440 px was not run (no browser) | 27 Dec 2026 |

## 5. Go / no-go

Proposed: go. The owner decides. R4 is closed and green: 2150 back-end, 1 e2e and 568 front-end tests pass; the 83 new test cases of S08 (J, E, S and C) pass; 100 of 100 security tests pass.

Not run: Semgrep (decision L-38), a real database, cache, key service, text message provider, a browser (Playwright, screenshots, the pixel comparison at 390 px and 1440 px), Docker, terraform, Jenkins, `next build`. The screens were tested against an in-memory server that follows the contract; the Nest module that wires the customer controllers is not built, so the real pair has not been run together.

Open owner items (all in `sprints/S08/DECISIONS-LOG.md`): the Messages choice ticked by default; the customer who taps I already registered without a registration in the tab (open point TBD-CUS01-03); the resend limit text, 3 a day on the page against 5 an hour in the contract (open point P-4); the four code-check refusals that `customer.v1.json` does not list; the Hindi texts that need a native reviewer. A client UAT week follows R4; its date is set by the owner.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R3: `docs/releases/R3/RELEASE.md`
- Sprint S07: `sprints/S07/PRD.md`, `sprints/S07/TASKS.md`, `sprints/S07/DECISIONS-LOG.md`
- Sprint S08: `sprints/S08/PRD.md`, `sprints/S08/TASKS.md`, `sprints/S08/DECISIONS-LOG.md`, `sprints/S08/test-results/summary.md`
- Release gate: `test-results/regression/2026-12-27_release/summary.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
