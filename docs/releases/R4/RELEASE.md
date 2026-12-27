# Release R4

**Version 0.1** · 27 Dec 2026 · Draft, sprint S07 in build · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R4 is the second part of the first customer epic, EPIC-CUS-01 (welcome, registration, consent and code sign-in). S07 saves the customer's language on the profile (back end, one story); S08 builds the four customer screens of the epic (welcome, registration, consent text, code sign-in). R4 is the first release with screens (4), so a client UAT week follows it (release plan section 5.1). Only S07 is planned and built here; S08 is listed from the plan and has no papers yet.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S07 | US-CUS01-006 | EPIC-CUS-01 | 5 | in build (`sprints/S07/PRD.md`, `TASKS.md`: 7 tasks) |
| S08 | US-CUS01-007, US-CUS01-008, US-CUS01-009, US-CUS01-010 | EPIC-CUS-01 | 47 (plan) | not planned yet; its `/prd` run comes after S07 passes the owner's checks |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS01-006 Platform saves the customer's language | 006-BE-01 to 006-BE-05 | S07 |
| US-CUS01-007 Customer sees the welcome screen and chooses how to start | 22 front-end cards (plan) | S08 |
| US-CUS01-008 Customer registers with name, number and agreement | 10 front-end cards (plan) | S08 |
| US-CUS01-009 Customer reads what the programme keeps and chooses | 6 front-end cards (plan) | S08 |
| US-CUS01-010 Customer enters the code and signs in | 9 front-end cards (plan) | S08 |

## 3. Client UAT

R4 has four screens (S08). The client UAT week follows S08. Date: to be set at sprint planning.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Baseline of S07 | to be filled when Task 0 of S07 runs (`sprints/S07/test-results/regression/2026-12-27_baseline/`) | |
| Closing regression of S07 | to be filled at the close of S07 | |
| Release regression (all earlier releases and the sprints of R4) | blank until the release closes (S08) | |
| Security (`S`) tests of R4 | S07 adds none (story has no security criterion of its own); 94 carried forward | |
| UX fidelity | not applicable in S07 (no screen); S08 adds the line | |

## 5. Go / no-go

Not decided. R4 closes with S08.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R3: `docs/releases/R3/RELEASE.md`
- Sprint S07: `sprints/S07/PRD.md`, `sprints/S07/TASKS.md`, `sprints/S07/DECISIONS-LOG.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
