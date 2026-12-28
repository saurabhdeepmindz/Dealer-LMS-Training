# Release R10

**Version 0.1** · 28 Dec 2026 · Sprints S19 and S20 built and closed; release gate run; owner: go as tested code only, not for deployment (29 Dec 2026) · Dates: UAT week to be set by the owner. Plan: `docs/releases/RELEASE-PLAN-v0.2.md`.

[TOC]

## 1. Scope

R10 builds the platform side of the assistant window of EPIC-CUS-04: the messages and records (S19), then the typed and spoken question and the chat hand-over (S20). No screen.

| Sprint | Stories | Epic | Cards | Status |
|---|---|---|---|---|
| S19 | US-CUS04-006, US-CUS04-007 | EPIC-CUS-04 | 12 | built and closed 28 Dec 2026: `sprints/S19/PRD.md`, `TASKS.md`, `WALKTHROUGH.md` |
| S20 | US-CUS04-003, US-CUS04-015, US-CUS04-016, US-CUS04-004 | EPIC-CUS-04 | 29 | built and closed 29 Dec 2026: `sprints/S20/PRD.md`, `TASKS.md`, `WALKTHROUGH.md`; STACK: NOT CHECKED |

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
| Closing of S20 and release regression | back end 521 files, 3826 tests, run twice; e2e 1; front end 126 files, 1329 tests; 55 browser checks; production build passes; `sprints/S20/test-results/regression/2026-12-29_closing/` | 29 Dec 2026 |
| Security | S tests of R10 pass; Semgrep 0; npm audit 0; `docs/reports/security/SECURITY-DEFECT-REPORT-R10.md` (1 security defect, closed) | 29 Dec 2026 |
| Defects | `docs/reports/defects/DEFECT-TREND-R10.md`; 11 open at the gate, 13 after the two logged at the go decision | 29 Dec 2026 |
| Stack check | **STACK: NOT CHECKED** (owner, 29 Dec 2026; the rules apply from S20.1) | 29 Dec 2026 |

## 5. Go / no-go

**Owner, 29 Dec 2026: GO for R10 as tested code only. Not for deployment.** The threat note signature stays open. Defects `DEF-CUS-043` (clip length) and `DEF-CUS-044` (Hinglish) were logged at this decision.

| Point accepted or carried | Detail |
|---|---|
| Open S1 and S2 defects | `DEF-PLT-001` (no app starts), `DEF-PLT-002` (no database connection), `DEF-PLT-003`, `DEF-CUS-039`, `DEF-CUS-040`; assigned to R10.5 by the owner |
| Stand-ins | The chat and the speech provider are stand-ins until EPIC-CUS-05 |
| Stack check | Not run for S20 |
| Threat note | Waits for the reviewer's signature |
| Clip length | Checked for WAV only |

R10.5 (`docs/releases/planned/R10.5-code-review-gap-v0.1.md`) starts after this release closes; S21 starts after R10.5.

## 6. Related documents

- Release plan: `docs/releases/RELEASE-PLAN-v0.2.md`
- Release R9: `docs/releases/R9/RELEASE.md`
- Test results map: `docs/modules/CUS/test-results-index/INDEX.md`
