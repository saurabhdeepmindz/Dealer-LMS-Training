# TASKS · Sprint S20.3 · Release R10.5

29 Dec 2026. **Built; stops for review before any merge.** No new screen.

[TOC]

## Tasks

- [x] Task 0: Baseline: run every test and save the run (P0)
  - All earlier tests pass: back-end unit 4,120, integration 246, front-end unit 1,329, UI 55, end-to-end. The three failures in `check.log` are the new tests of task 1.
- [x] Task 1: Failing tests (P0) · `backend/tests/integration/front-forwarding.int.ts`
- [x] Task 2: Proposal, with a trial (P0)
- [x] Task 3: REVIEW GATE: the owner reviews the proposal (P0)
- [x] Task 4: Build the forwarding, `npm run dev:local` and the local allowed origin (P0)
- [x] Task 5: Retest: the tests, then register and sign-in in a real browser (P0)
  - Acceptance: DEF-PLT-011 `Verified` or `Reopened`.
- [x] Task 6: Closing regression run twice, `check.sh`, walkthrough, delivery status; stop for the owner's review (P0)

## Closing numbers (29 Dec 2026)

| Check | Result |
|---|---|
| `check.sh`, secret scan included | PASS, twice |
| Back-end unit | 4,120 pass, twice |
| Integration on PostgreSQL | 252 pass, twice |
| Front-end unit | 1,333 pass, twice |
| UI (Playwright) | 55 pass, twice |
| End-to-end | 2 pass, twice |
| Front-end production build | succeeds |
| Semgrep `p/default`, `p/secrets` on the changed files | 0 findings |
| `npm audit` | 0 runtime; 5 development only (DEF-PLT-004) |

