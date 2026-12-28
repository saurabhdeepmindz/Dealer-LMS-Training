# Release R10

**Version 0.1** · 28 Dec 2026 · Draft, sprint S19 built and closed, sprint S20 planned · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R10 builds the platform side of the assistant window of EPIC-CUS-04: the messages and records (S19), then the typed and spoken question and the chat hand-over (S20). No screen.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S19 | US-CUS04-006, US-CUS04-007 | EPIC-CUS-04 | 12 | built and closed 28 Dec 2026: `sprints/S19/PRD.md`, `TASKS.md`, `WALKTHROUGH.md` |
| S20 | US-CUS04-003, US-CUS04-015, US-CUS04-016, US-CUS04-004 | EPIC-CUS-04 | 29 | planned 29 Dec 2026: `sprints/S20/PRD.md`, `TASKS.md` |

## 2. Stories, sub-tasks and sprint

| Story | Sub-tasks (cards) | Sprint |
|---|---|---|
| US-CUS04-006 Platform gives the tenant's waiting, refusal and error messages in each language | 006-BE-01 to 006-BE-08 and IN-01 | S19 |
| US-CUS04-007 Platform records unanswered questions and keeps an audit trail of answers | 007-BE-01, 007-BE-02 and IN-01 | S19 |

## 3. Client UAT

R10 has no screen.

## 4. Regression gate

| Check | Result | Run date |
|---|---|---|
| Closing of S19 | back end 513 files, 3771 tests, e2e 1, run twice; front end unchanged (1325 unit, 55 browser checks at the S19 baseline); `sprints/S19/test-results/` | 28 Dec 2026 |
| Release gate | to be filled in S20 (S20 closes R10) | |

## 5. Go / no-go

To be written at the release gate of S20.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R9: `docs/releases/R9/RELEASE.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
