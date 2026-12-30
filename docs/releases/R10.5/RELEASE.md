# Release R10.5: code review gaps

**Version 0.1** · 29 Dec 2026 · S20.1 and S20.2 closed. Plan: `docs/releases/planned/R10.5-code-review-gap-v0.8.md`.

[TOC]

## 1. Scope

Close the gaps between the code and the HLD (v3) found by the code review, before any new feature sprint. No new feature.

## 2. Sprints

| Sprint | Subject | Defects | Status |
|---|---|---|---|
| S20.1 | Database foundation and gates | DEF-PLT-002; DEF-CUS-034 (starts) | built and closed 29 Dec 2026: `sprints/S20.1/PRD.md`, `TASKS.md`, `WALKTHROUGH.md` |
| S20.2 | Back end starts | DEF-PLT-001, 005, 007, 009, 010, 012 | built, merged and closed 29 Dec 2026: `sprints/S20.2/PRD.md`, `TASKS.md`, `WALKTHROUGH.md` |
| S20.3 | The screen reaches the API | DEF-PLT-011 | built, merged and closed 29 Dec 2026: `sprints/S20.3/PRD.md`, `TASKS.md`, `WALKTHROUGH.md` |
| S20.6 | Back-end libraries | DEF-PLT-003 | built, merged and closed 29 Dec 2026; full product image not checked: `sprints/S20.6/WALKTHROUGH.md` |
| S20.8 | Schema corrections of the built tables; secret scan in a worktree | DEF-PLT-013, 015 | built, reviewed, merged and closed 30 Dec 2026: `sprints/S20.8/WALKTHROUGH.md` |
| S20.7 | Server data and client state | DEF-CUS-036; found and fixed: DEF-CUS-045, 046 | built, reviewed, merged and closed 30 Dec 2026; screens keep full page loads (plan, section 4a): `sprints/S20.7/WALKTHROUGH.md` |
| S20.10 | Production build runs its screens | DEF-PLT-017 (S1) | built, reviewed, merged and closed 30 Dec 2026: `sprints/S20.10/WALKTHROUGH.md` |
| S20.4 | Forms and front-end behaviour | DEF-CUS-034, 038, 039, 040, 047; DEF-PLT-018, 019 | not planned |
| S20.9 | Repeat protection: callers not signed in; removal of old records | DEF-PLT-014, 016 | planned, before S20.5 |
| S20.5 | Tailwind, accessibility, close and release gate | DEF-CUS-037, 041 | not planned |

## 3. Regression gate

| Check | Result | Run date |
|---|---|---|
| Release gate | to be filled in S20.5 | |
| Speed under load of the web application's pages | **not measured**; to be covered before release (plan, section 4b) | |

## 4. Go / no-go

To be written at the release gate of S20.5.

## 5. Related documents

- Code review: `docs/reports/FRONTEND-STACK-REVIEW-2026-12-29.html`
- Defect register: `docs/defects/DEFECT-REGISTER.csv`
