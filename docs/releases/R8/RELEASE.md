# Release R8

**Version 0.1** · 28 Dec 2026 · Draft, sprint S15 closed 28 Dec 2026, sprint S16 planned · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R8 builds the screens of the learning stages of EPIC-CUS-03 (Learning: home, stages and lesson tips) on top of the back end of R7. S15 builds the home screen CUS-05 with the stages and the next step (US-CUS03-008) and the slot that the assistant guide card is placed in (US-CUS03-012, the platform side only; the card is another code base); it has 20 cards (all front end). S16 builds the Awareness tip screen CUS-06 (US-CUS03-009) and the Education tip screen CUS-07 (US-CUS03-010) and closes R8 (20 cards, all front end). R8 has three screens (release plan section 5.1), so the client UAT week follows S16.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S15 | US-CUS03-008, US-CUS03-012 | EPIC-CUS-03 | 20 (front end 20) | closed 28 Dec 2026: `sprints/S15/PRD.md`, `TASKS.md`: 22 tasks, `DECISIONS-LOG.md`, `test-results/summary.md` |
| S16 | US-CUS03-009, US-CUS03-010 | EPIC-CUS-03 | 20 (front end 20) | closed 28 Dec 2026: `sprints/S16/PRD.md`, `TASKS.md`: 22 tasks, `DECISIONS-LOG.md`, `test-results/summary.md` |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS03-008 Customer sees the home screen with the stages and the next step | 008-FE-01 to 008-FE-14, 008-IN-01 | S15 |
| US-CUS03-012 Platform gives the assistant guide card its session, language and tip text | 012-FE-01 to 012-FE-03, 012-IN-01, 012-IN-02 | S15 |
| US-CUS03-009 Customer reads the Awareness tips one at a time and can skip | 009-FE-01 to 009-FE-10, 009-IN-01 | S16 |
| US-CUS03-010 Customer reads the Education tips about their own bike and taps points | 010-FE-01 to 010-FE-08, 010-IN-01 | S16 |

## 3. Client UAT

R8 has three screens (CUS-05 Home in S15; CUS-06 and CUS-07 in S16). The client UAT week follows S16; the screens are judged against HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html, HF-CUS-06-lesson-tip-awareness.html and HF-CUS-07-lesson-tip-education-know-your-bike.html. UAT week: to be set by the owner.

Screens for the owner's UAT: CUS-05 Home (S15), CUS-06 Lesson tip, Awareness (S16) and CUS-07 Lesson tip, Education: know your bike (S16).

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S15 | 433 files and 3317 back-end tests, 1 e2e, 77 files and 852 front-end tests pass; structure check pass (both, allow-list empty); audit 0; back-end tsc 0 errors (front-end tsc 2 errors, both in the copied skeleton of the home route) (`sprints/S15/test-results/regression/2026-12-28_baseline/`) | 28 Dec 2026 |
| Closing of S15 | 433 files and 3317 back-end tests (run twice), 1 e2e, 97 files and 1063 front-end tests pass (211 new, 45 new test case ids, 2 new `S` tests: 186 in all); every baseline test by name still passes, 0 skipped; structure check pass (both, allow-list empty); audit 0; back-end tsc 0 and front-end tsc 0 errors (`sprints/S15/test-results/regression/2026-12-28_closing/`, `sprints/S15/test-results/summary.md`) | 28 Dec 2026 |
| Baseline of S16 | 433 files and 3317 back-end tests, 1 e2e, 97 files and 1063 front-end tests pass; structure check pass (both, allow-list empty); audit 0; back-end tsc 0 errors (front-end tsc 2 errors, both in the copied skeleton of the lesson route) (`sprints/S16/test-results/regression/2026-12-28_baseline/`) | 28 Dec 2026 |
| Closing of S16 | 433 files and 3317 back-end tests (run twice), 1 e2e, 117 files and 1292 front-end tests pass (229 new, 83 new test case ids, 6 new `S` tests: 192 in all); every baseline test by name still passes, 0 skipped; structure check pass (both, allow-list empty); audit 0; back-end tsc 0 and front-end tsc 0 errors (`sprints/S16/test-results/regression/2026-12-28_closing/`, `sprints/S16/test-results/summary.md`) | 28 Dec 2026 |
| Release regression (all earlier releases and the sprints of R8) | the whole back-end suite (R1 to R8), the e2e test and the front-end suite (S04, S08, S10, S12, S15, S16) are green: 3317, 1 and 1292 tests, 0 skipped; by name no test of the closing run is missing; `sprints/S16/test-results/regression/2026-12-28_release-gate/summary.md` | 28 Dec 2026 |
| Security (`S`) tests of R8 | S15 adds 2 (008: S01, S02) and S16 adds 6 (009: 3, 010: 3), all pass; 184 carried forward from R7; 192 in the project (`sprints/S16/test-results/security/s-tests.log`) | 28 Dec 2026 |
| UX fidelity | the markup, class names and texts of the screens are compared with the high-fidelity pages HF-CUS-05, 06, 07 and 49 (texts in order, classes, labelled bar, named red points, locked cards not links, Hindi, narrow width, keyboard) by the four UX walks, which fail when the control they walk is removed; accepted differences are written in `sprints/S15/DECISIONS-LOG.md` and `sprints/S16/DECISIONS-LOG.md`. A pixel comparison and a Playwright run in a real browser were not run (no browser here) | 28 Dec 2026 |

## 5. Go / no-go

**Proposed: go. The owner decides.** All tests of R1 to R8 are green by name (3317 back-end tests, 1 e2e test and 1292 front-end tests, 0 skipped), the structure allow-lists are empty, the audit is clean, both type checks are clean and the 192 security tests pass. R8 has three screens (CUS-05 Home, CUS-06 Lesson tip Awareness, CUS-07 Lesson tip Education); the client UAT week follows and is to be set by the owner. Not run, so not proved: Semgrep (decision L-38), a browser run (Playwright) and a pixel comparison with the high-fidelity pages, a real server, Docker, terraform, Jenkins, `next build`, the Nest module that wires the lesson and model routes into the running app, and the wiring of the real answer queue into the tip save. Stand-ins that remain until the owner epics are built: the chat guide card (another code base; a port with a fake card), and the content, signing and quiz sources named in R7. Open owner items are in `sprints/S16/DECISIONS-LOG.md` and `sprints/S15/DECISIONS-LOG.md`; the main ones are the places of the red points of the vehicle picture (API-PRG-03 gives none), what the server gives for 'Another model', the back arrow of the first Education tip (the criterion asks for the stage-complete screen of the stage before), the 3 second limit for a slow picture, a native-speaker check of the Hindi texts, and two earlier tests that failed once each under load (their logs are kept). Pipeline steps are not marked done.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R7: `docs/releases/R7/RELEASE.md`
- Sprint S15: `sprints/S15/PRD.md`, `sprints/S15/TASKS.md`, `sprints/S15/DECISIONS-LOG.md`
- Sprint S16: `sprints/S16/PRD.md`, `sprints/S16/TASKS.md`, `sprints/S16/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
