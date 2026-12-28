# PRD · Sprint S17.5 · Release R9 · Defect fixes

28 Dec 2026 · For the owner and the session that runs the sprint · Built and closed 28 Dec 2026. The plan below covers the first 10 defects; the owner added DEF-CUS-011 to 032 during the sprint (see TASKS.md).

[TOC]

## 1. Goal

Fix the 10 defects found when the built screens were compared with their high-fidelity (HF) pages, and leave a browser comparison in place so that they cannot come back. No new feature is built. The S18 scope does not change.

## 2. Defects

| Defect | Severity | What is wrong | Cause category | Recommended fix | Tasks (failing test, proposal) |
|---|---|---|---|---|---|
| DEF-CUS-001 | S1 | Production build (next build) fails on the /consent page | Coding | Read the request data inside <Suspense> so that every route can be built | 2 and 12 |
| DEF-CUS-002 | S2 | Text is unreadable when the device is in dark mode | Coding | Remove the starter rules from globals.css so that the design styles apply in light and dark | 3 and 13 |
| DEF-CUS-003 | S2 | Programme name, logo and assistant name disappear after sign-in (header empty, 'Assistant / A') | Design | Keep the tenant look for the browser session (cleared with the session) and restore it on load | 4 and 14 |
| DEF-CUS-004 | S3 | Bottom button bar does not stay on screen; Skip is hidden on a long lesson | Coding | Remove overflow-x:hidden from html and body (same file as DEF-CUS-002) | 5 and 15 |
| DEF-CUS-005 | S3 | Menu: Exit session is not red and the progress percentage is not bold red | Coding | Add the .cx-row.danger and .cx-row .pct rules of the HF page to customer.css | 6 and 16 |
| DEF-CUS-006 | S3 | Assistant name is not bold in the assistant message | Coding | Show the assistant name without the wrapping span, or narrow the .cx-asst-name span rule | 7 and 17 |
| DEF-CUS-007 | S3 | Welcome shows the kiosk dealer box on every device; the mockup shows it only for the kiosk state | Coding | Show the kiosk dealer box only on a kiosk; take the rule for kiosk detection from the LLD | 8 and 18 |
| DEF-CUS-008 | S3 | Icons differ: three error and state cards, the slow-network card and the session-ended picture | UX or HF | Use the icons of HF-CUS-22 and HF-CUS-23 | 9 and 19 |
| DEF-CUS-009 | S4 | Dealer line pin icon, consent shield icon and the arrow beside 'Read the full text' differ | UX or HF | Use the pin, shield and arrow icons of HF-CUS-02 and HF-CUS-03 | 10 and 20 |
| DEF-CUS-010 | S4 | Blank strip of 40 px below the bottom button bar | UX or HF | Use min-height:100dvh for .cx-app; the 40 px belonged to the mockup review bar | 11 and 21 |

Evidence and causes: `docs/defects/UI-DIFFERENCES-R9-v0.1.md`. Register: `docs/defects/DEFECT-REGISTER.csv`.

## 3. How a defect is fixed

1. A test that fails on main for the reason in the register.
2. A fix proposal: a copy of the LLD and pseudo-code with the fix marked, under `docs/defects/fixes/DEF-CUS-nnn/`, with a `FIX-HEADER.md` (base LLD version, base commit, failing test). No code on main.
3. **One review of all 10 proposals together** (Task 22).
4. `merge-accepted-fixes` on the accepted list, one defect at a time.
5. Retest, step S31 and closing regression.

The failing tests stay red on main from Task 2 until their fix is merged. They are expected failures of this sprint only; every earlier test must stay green.

## 4. Linked defects and merge order

- DEF-CUS-002 and DEF-CUS-004 change `globals.css`.
- DEF-CUS-005, 006 and 010 may each change `customer.css`.
- Merge order: 001, 002, 004, 010, 005, 006, 003, 007, 008, 009. Each later fix is re-checked against the earlier ones.

## 5. Decision D1: browser test packages (taken)

**D1 · Approved by the owner on 28 Dec 2026:** `@playwright/test` (1.66) and `pngjs` (7.0) are development-only dependencies of the front end. This replaces the earlier rule that the front end has no test package of its own, for the browser comparison only; unit specs still run with the back-end Vitest (`npm run test:unit`).

- Both are installed, not yet committed. After the install: `npm audit` 0 findings, 1292 front-end tests pass, structure check and `tsc` clean.
- No browser is downloaded: use the installed Edge (`channel: 'msedge'`, checked on this computer) or Chrome.
- No third package. `pngjs` ships no types, so Task 1 adds a small local declaration file instead of `@types/pngjs`.

## 6. Prevention

| Action | What | Where |
|---|---|---|
| PA-01 | The production build is part of step S31 | skills updated 28 Dec 2026; Task 24 |
| PA-02 | Step S31 runs in a browser in every sprint: real journey, reload, dark mode, long content | skills updated 28 Dec 2026; Tasks 1 and 24 |

## 7. Out of scope

The company line under the programme name, the lesson page heading and the name on the session-ended screen (owner points in the difference report), any back-end work, and S18.

## 8. Tests carried forward

From the S17 closing run: 479 back-end test files with 3638 tests, 117 front-end test files with 1292 tests, 1 end-to-end test. All must still pass by name.
