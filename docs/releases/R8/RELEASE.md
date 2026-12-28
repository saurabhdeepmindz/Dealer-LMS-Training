# Release R8

**Version 0.1** · 28 Dec 2026 · Draft, sprint S15 closed 28 Dec 2026, sprint S16 planned · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R8 builds the screens of the learning stages of EPIC-CUS-03 (Learning: home, stages and lesson tips) on top of the back end of R7. S15 builds the home screen CUS-05 with the stages and the next step (US-CUS03-008) and the slot that the assistant guide card is placed in (US-CUS03-012, the platform side only; the card is another code base); it has 20 cards (all front end). S16 builds the Awareness tip screen CUS-06 (US-CUS03-009) and the Education tip screen CUS-07 (US-CUS03-010) and closes R8 (20 cards, all front end). R8 has three screens (release plan section 5.1), so the client UAT week follows S16.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S15 | US-CUS03-008, US-CUS03-012 | EPIC-CUS-03 | 20 (front end 20) | closed 28 Dec 2026: `sprints/S15/PRD.md`, `TASKS.md`: 22 tasks, `DECISIONS-LOG.md`, `test-results/summary.md` |
| S16 | US-CUS03-009, US-CUS03-010 | EPIC-CUS-03 | 20 (front end 20) | planned 28 Dec 2026: `sprints/S16/PRD.md`, `TASKS.md`: 22 tasks, `DECISIONS-LOG.md` |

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

The baseline of S16 and the release gate (sections 4 and 5 in full, the go / no-go result) are written by S16.

## 5. Go / no-go

Not decided yet: R8 closes with S16 (the result is written by the closing task of S16 as 'proposed: go, owner decides').

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R7: `docs/releases/R7/RELEASE.md`
- Sprint S15: `sprints/S15/PRD.md`, `sprints/S15/TASKS.md`, `sprints/S15/DECISIONS-LOG.md`
- Sprint S16: `sprints/S16/PRD.md`, `sprints/S16/TASKS.md`, `sprints/S16/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
