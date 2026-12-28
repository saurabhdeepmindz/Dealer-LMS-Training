# TASKS · Sprint S17.5 · Release R9 · Defect fixes

Planned on 28 Dec 2026 with the defect sprint mode of `prd-from-lld`. **Not started.** Read `PRD.md` first; decision D1 there (two development packages) is taken and both are installed. One task per `/dev` run. A defect is never coded by `/dev`: it writes the failing test or the fix proposal; `merge-accepted-fixes` puts the code on main.

Results go to `docs/releases/R9/sprints/S17.5/test-results/`.

## Preparation

- [x] Task 0: Baseline: run every earlier test (`npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end), structure check in both, audit and `tsc`; also run `next build` and record its failure (DEF-CUS-001) (P0)
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 3638 back-end, 1292 front-end, 1 end-to-end
  - Files: none
  - Acceptance: every earlier test is green and the run is saved to `test-results/regression/<date>_baseline/`. If not, the sprint stops.
  - Completed: 2026-12-28 - baseline green: 479 files and 3638 back-end tests, 1 e2e, 117 files and 1292 front-end tests, structure check passes in both, audit 0, tsc 0 errors. `next build` fails as expected, on five routes: /, /register, /consent, /code and the lesson page (DEF-CUS-001). Saved in test-results/regression/2026-12-28_baseline. New defect logged: DEF-CUS-011 (tab title), Open, not in this sprint.

- [x] Task 1: Build the UX harness of step S31: Playwright with the installed browser, the HF comparison helper, one spec for the built screens (HF-CUS-01 to 07 and 20 to 23) with mocked answers, dark scheme, reload and long content (P0)  [PA-02]
  - Story / criterion: none (prevention)
  - Tests first: the comparison runs and reports the known differences
  - Files: `source-code/frontend/tests/ux/` (with a local type declaration for `pngjs`, and `channel: 'msedge'`); `@playwright/test` and `pngjs` are already in `package.json` (D1)
  - Acceptance: `UX=1 npx playwright test ux/` runs on this computer and saves HF, app and difference pictures to `test-results/ux/<date>/`. No screen is fixed in this task.
  - Completed: 2026-12-28 - `npm run test:ux` runs 11 screens and 3 conditions (dark scheme, reload, long content). All 11 screens differ by more than 0.5 % before any fix; dark scheme and reload fail (DEF-CUS-002, 003), long content passes. Saved in test-results/ux/2026-12-28_harness-first-run. New defect logged: DEF-CUS-012, Open, not in this sprint. S31 HF fidelity: NOT CHECKED: judged in Task 24, after the fixes.

## Failing tests

- [x] Task 2: Failing test of DEF-CUS-001: Production build (next build) fails on the /consent page (P0)  [DEF-CUS-001]
  - Story / criterion: US-CUS01-009
  - Defect: DEF-CUS-001 · S1 · Coding
  - Tests first: next build of the whole front end succeeds
  - Files: `npx next build` (saved log)
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-001-red.log: `next build` fails on 5 routes: /, /register, /consent, /code (runtime data outside <Suspense>) and the lesson page (usePathname outside <Suspense>). No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 3: Failing test of DEF-CUS-002: Text is unreadable when the device is in dark mode (P0)  [DEF-CUS-002]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-002 · S2 · Coding
  - Tests first: In dark colour scheme the welcome title, header name and assistant text have the design colours; page background and font are those of the design
  - Files: `source-code/frontend/tests/ux/def-cus-002.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-002-red.log: 1 failing: dark background rgb(10,10,10), light text and Arial instead of the design. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 4: Failing test of DEF-CUS-003: Programme name, logo and assistant name disappear after sign-in (header empty, 'Assistant / A') (P0)  [DEF-CUS-003]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-003 · S2 · Design
  - Tests first: After sign-in and after a reload, home, menu and lesson show the programme name, logo and assistant name
  - Files: `source-code/frontend/tests/ux/def-cus-003.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-003-red.log: 1 failing: header holds only the language switch and the assistant is 'Assistant' on home, menu and lesson. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 5: Failing test of DEF-CUS-004: Bottom button bar does not stay on screen; Skip is hidden on a long lesson (P0)  [DEF-CUS-004]
  - Story / criterion: US-CUS03-009
  - Defect: DEF-CUS-004 · S3 · Coding
  - Tests first: On a lesson taller than the window the button bar stays at the bottom and Skip is visible
  - Files: `source-code/frontend/tests/ux/def-cus-004.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-004-red.log: 1 failing: Skip is outside the window (ratio 0). No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 6: Failing test of DEF-CUS-005: Menu: Exit session is not red and the progress percentage is not bold red (P0)  [DEF-CUS-005]
  - Story / criterion: US-CUS02-007
  - Defect: DEF-CUS-005 · S3 · Coding
  - Tests first: The Exit session row is in the danger colour and the percentage is bold in the primary colour
  - Files: `source-code/frontend/tests/ux/def-cus-005.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-005-red.log: 1 failing: Exit session and the percentage differ from HF-CUS-20 in colour and weight. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 7: Failing test of DEF-CUS-006: Assistant name is not bold in the assistant message (P0)  [DEF-CUS-006]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-006 · S3 · Coding
  - Tests first: The assistant name is bold and the label after it is grey
  - Files: `source-code/frontend/tests/ux/def-cus-006.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-006-red.log: 1 failing: the phone shows the kiosk dealer box. The kiosk side of the test waits for the rule in the fix proposal. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 8: Failing test of DEF-CUS-007: Welcome shows the kiosk dealer box on every device; the mockup shows it only for the kiosk state (P0)  [DEF-CUS-007]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-007 · S3 · Coding
  - Tests first: On a phone the welcome screen matches the main state of HF-CUS-01; the kiosk state still shows the box
  - Files: `source-code/frontend/tests/ux/def-cus-007.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-007-red.log: 2 failing: six state cards and the session-ended picture draw other icons than the HF pages. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 9: Failing test of DEF-CUS-008: Icons differ: three error and state cards, the slow-network card and the session-ended picture (P0)  [DEF-CUS-008]
  - Story / criterion: US-CUS02-010
  - Defect: DEF-CUS-008 · S3 · UX or HF
  - Tests first: Each card and the session-ended picture draw the icon of the HF page
  - Files: `source-code/frontend/tests/ux/def-cus-008.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-008-red.log: 2 failing: pin, shield and arrow differ. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 10: Failing test of DEF-CUS-009: Dealer line pin icon, consent shield icon and the arrow beside 'Read the full text' differ (P0)  [DEF-CUS-009]
  - Story / criterion: US-CUS01-009
  - Defect: DEF-CUS-009 · S4 · UX or HF
  - Tests first: The three icons are those of the HF pages
  - Files: `source-code/frontend/tests/ux/def-cus-009.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-009-red.log: 1 failing: 40 px are left below the button bar. No product code changed. S31 HF fidelity: NOT CHECKED: no screen changed in this task.

- [x] Task 11: Failing test of DEF-CUS-010: Blank strip of 40 px below the bottom button bar (P0)  [DEF-CUS-010]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-010 · S4 · UX or HF
  - Tests first: The product fills the window: nothing is left below the button bar
  - Files: `source-code/frontend/tests/ux/def-cus-010.ux.ts`
  - Acceptance: the test fails on main for the reason in the register; the red run is saved. No product code changes.
  - Completed: 2026-12-28 - red run saved in test-results/unit/def-cus-010-red.log: 40 px are left below the button bar. (Ticked late.)

## Fix proposals (reviewed together)

- [x] Task 12: Fix proposal of DEF-CUS-001 (P0)  [DEF-CUS-001]
  - Story / criterion: US-CUS01-009
  - Defect: DEF-CUS-001 · S1 · recommended fix: Read the request data inside <Suspense> so that every route can be built
  - Tests first: the failing test of Task 2
  - Files: `docs/defects/fixes/DEF-CUS-001/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/app/(public)/consent/page.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-001`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-001/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 13: Fix proposal of DEF-CUS-002 (P0)  [DEF-CUS-002]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-002 · S2 · recommended fix: Remove the starter rules from globals.css so that the design styles apply in light and dark
  - Tests first: the failing test of Task 3
  - Files: `docs/defects/fixes/DEF-CUS-002/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/app/globals.css
  - Acceptance: fix marked with `@fix DEF-CUS-002`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-002/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 14: Fix proposal of DEF-CUS-003 (P0)  [DEF-CUS-003]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-003 · S2 · recommended fix: Keep the tenant look for the browser session (cleared with the session) and restore it on load
  - Tests first: the failing test of Task 4
  - Files: `docs/defects/fixes/DEF-CUS-003/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/providers/tenant.provider.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-003`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-003/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 15: Fix proposal of DEF-CUS-004 (P0)  [DEF-CUS-004]
  - Story / criterion: US-CUS03-009
  - Defect: DEF-CUS-004 · S3 · recommended fix: Remove overflow-x:hidden from html and body (same file as DEF-CUS-002)
  - Tests first: the failing test of Task 5
  - Files: `docs/defects/fixes/DEF-CUS-004/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/app/globals.css
  - Acceptance: fix marked with `@fix DEF-CUS-004`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-004/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 16: Fix proposal of DEF-CUS-005 (P0)  [DEF-CUS-005]
  - Story / criterion: US-CUS02-007
  - Defect: DEF-CUS-005 · S3 · recommended fix: Add the .cx-row.danger and .cx-row .pct rules of the HF page to customer.css
  - Tests first: the failing test of Task 6
  - Files: `docs/defects/fixes/DEF-CUS-005/` (copy of docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/styles/customer.css
  - Acceptance: fix marked with `@fix DEF-CUS-005`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-005/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 17: Fix proposal of DEF-CUS-006 (P0)  [DEF-CUS-006]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-006 · S3 · recommended fix: Show the assistant name without the wrapping span, or narrow the .cx-asst-name span rule
  - Tests first: the failing test of Task 7
  - Files: `docs/defects/fixes/DEF-CUS-006/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-006`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-006/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 18: Fix proposal of DEF-CUS-007 (P0)  [DEF-CUS-007]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-007 · S3 · recommended fix: Show the kiosk dealer box only on a kiosk; take the rule for kiosk detection from the LLD
  - Tests first: the failing test of Task 8
  - Files: `docs/defects/fixes/DEF-CUS-007/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-007`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-007/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 19: Fix proposal of DEF-CUS-008 (P0)  [DEF-CUS-008]
  - Story / criterion: US-CUS02-010
  - Defect: DEF-CUS-008 · S3 · recommended fix: Use the icons of HF-CUS-22 and HF-CUS-23
  - Tests first: the failing test of Task 9
  - Files: `docs/defects/fixes/DEF-CUS-008/` (copy of docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/components/shared/StateMessage/StateMessage.tsx; source-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-008`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-008/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 20: Fix proposal of DEF-CUS-009 (P0)  [DEF-CUS-009]
  - Story / criterion: US-CUS01-009
  - Defect: DEF-CUS-009 · S4 · recommended fix: Use the pin, shield and arrow icons of HF-CUS-02 and HF-CUS-03
  - Tests first: the failing test of Task 10
  - Files: `docs/defects/fixes/DEF-CUS-009/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx; source-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx; source-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx
  - Acceptance: fix marked with `@fix DEF-CUS-009`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-009/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

- [x] Task 21: Fix proposal of DEF-CUS-010 (P0)  [DEF-CUS-010]
  - Story / criterion: US-CUS01-007
  - Defect: DEF-CUS-010 · S4 · recommended fix: Use min-height:100dvh for .cx-app; the 40 px belonged to the mockup review bar
  - Tests first: the failing test of Task 11
  - Files: `docs/defects/fixes/DEF-CUS-010/` (copy of docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md, pseudo-code and `FIX-HEADER.md`); code files the fix will touch: source-code/frontend/src/styles/customer.css
  - Acceptance: fix marked with `@fix DEF-CUS-010`; register status `Fix proposed`; **no code on main**.
  - Completed: 2026-12-28 - proposal in docs/defects/fixes/DEF-CUS-010/; tried in a throwaway copy with the other fixes. Status Fix proposed. No product code on main changed.

## Review, merge and close

- [x] Task 22: REVIEW GATE (owner): review all 10 fix proposals together and decide Accepted or Changes needed for each (not a coding task) (P0)
  - Note 2026-12-28: the review sheet docs/defects/fixes/REVIEW-S17.5.md is ready. **Waiting for the owner's decision**; the sprint stops here.
  - Story / criterion: none
  - Tests first: none
  - Files: `docs/defects/fixes/REVIEW-S17.5.md` (one table: defect, what changes, files, link, decision), `docs/defects/DEFECT-REGISTER.csv`
  - Acceptance: prepare the review table, then **stop and wait**. The session never records a decision for the owner.
  - Completed: 2026-12-28 - the owner accepted all ten proposals and added DEF-CUS-013.

- [x] Task 23: `/merge-fix` on the merge list of the accepted defects, in the order of PRD section 4 (P0)
  - Story / criterion: none
  - Tests first: each failing test passes after its fix
  - Files: as named in the accepted proposals
  - Acceptance: each accepted defect merged or held with a reason; register updated; `merge-accepted-fixes` rules followed.
  - Completed: 2026-12-28 - 13 defects merged one by one (10 reviewed, plus 011, 012, 013 on the owner's instruction); after each, its test passed and 1292 front-end unit tests passed.

- [x] Task 24: Step S31: HF fidelity check of all built screens, and the production build (P0)  [PA-01, PA-02]
  - Completed: 2026-12-28 - after DEF-CUS-018 to 032 all 11 screens pass, on the development server, with the exclusions listed in test-results/ux/2026-12-28_after-018-032/SUMMARY.md; production build succeeds.
  - Story / criterion: none
  - Tests first: the run is the test
  - Files: `test-results/ux/<date>/`, `test-results/summary.md`, `docs/releases/R9/RELEASE.md`
  - Acceptance: every screen passes or has a difference the owner accepted; `next build` succeeds; the result line `S31 HF fidelity: ...` is written. `NOT CHECKED` leaves the sprint open.
  - Run 2026-12-28, not passed: S31 HF fidelity: 11 screens, 3 passed, 0 accepted, 8 failed; next build succeeds. See test-results/ux/2026-12-28_after-fixes/SUMMARY.md. **Stays open** until the differences are fixed or accepted by the owner.

- [x] Task 25: Retest, closing regression and close: run the baseline set and the new tests, compare by name, set each defect to `Verified` or `Reopened` (P0)
  - Story / criterion: none (regression)
  - Tests first: none; the run is the test
  - Files: `test-results/regression/<date>_closing/`, `test-results/summary.md`, the register
  - Acceptance: no earlier test lost; no S1 or S2 open; `RELEASE.md` and the delivery status refreshed. The release gate of R9 stays with S18.
  - Completed: 2026-12-28 - closing regression green: 479 files and 3638 back-end tests, 1 e2e, 117 files and 1292 front-end tests, structure check, tsc, audit of runtime packages 0 (5 in development-only packages under @nestjs/mau), Semgrep 0 findings in the changed files. DEF-CUS-001 to 013 Verified. New: DEF-CUS-016, 017 (Open).

## Added by the owner on 28 December 2026

- [x] Task 26: Fix DEF-CUS-014, long programme name runs under the language switch (P0)  [DEF-CUS-014]
  - Completed: 2026-12-28 - failing test first, then fixed; 1292 front-end unit tests passed.
- [x] Task 27: Fix DEF-CUS-015, the code screen promised three new codes; the limit stays 5 an hour (owner, open point P-4) (P0)  [DEF-CUS-015]
  - Completed: 2026-12-28 - wording only, English and Hindi; one earlier markup test ignores the mock-up line, with the reason written in it.
- [x] Task 28: Fix DEF-CUS-016, a kiosk sign-in was stored as a phone session (P0)  [DEF-CUS-016]
  - Completed: 2026-12-28 - failing test first, then fixed; 1292 front-end unit tests passed.
- [x] Task 29: Fix DEF-CUS-017, idle notice covered the header and left grey ground (P0)  [DEF-CUS-017]
  - Completed: 2026-12-28 - failing test first, then fixed. Closing regression: 3638 back-end, 1 e2e, 1292 front-end (with storybook-static removed), build, Storybook build, tsc, structure check, audit 0, Semgrep 0. S31 HF fidelity: 11 screens, 3 passed, 0 accepted, 8 failed (Task 24 stays open).

## Added by the owner on 28 December 2026: S31 review items

- [x] Task 30: Fix DEF-CUS-018, Styles written on the element are refused by the content security policy on pages loaded from the server; the menu rows touch (P0)  [DEF-CUS-018]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 31: Fix DEF-CUS-019, After Exit session or the idle time-out the screen loses the kind of device and a kiosk never returns to the start (P0)  [DEF-CUS-019]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 32: Fix DEF-CUS-020, The back button draws a chevron where the mock-ups draw an arrow (P0)  [DEF-CUS-020]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 33: Fix DEF-CUS-021, The icons of the message cards are all black; the mock-ups use red, amber and grey (P0)  [DEF-CUS-021]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 34: Fix DEF-CUS-022, Base text is 16 px; the mock-ups use 14 px on 22 px (P0)  [DEF-CUS-022]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 35: Fix DEF-CUS-023, The text of the consent boxes starts 7 px left of the mock-up (P0)  [DEF-CUS-023]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 36: Fix DEF-CUS-024, Registration shows a note meant for reviewers about the consent wording (P0)  [DEF-CUS-024]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 37: Fix DEF-CUS-025, The consent sentence says 'the programme owner' instead of naming the owner (P0)  [DEF-CUS-025]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 38: Fix DEF-CUS-026, The consent screen says choices can be changed from the menu; the menu has no such option (P0)  [DEF-CUS-026]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 39: Fix DEF-CUS-027, Mock-up 04 did not show the new-code line as the screen says it (P0)  [DEF-CUS-027]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 40: Fix DEF-CUS-028, Mock-up 07 lacked the sound button that mock-up 06 and the screen have (P0)  [DEF-CUS-028]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 41: Fix DEF-CUS-029, Comparison test data repeated the bike model in the picture caption (P0)  [DEF-CUS-029]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 42: Fix DEF-CUS-030, Comparison of screen 21 counted the sample title behind the notice; the notice also started 8 px under the header (P0)  [DEF-CUS-030]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 43: Fix DEF-CUS-031, Comparison of screen 22 opened the page by its address and compared the wrong state (P0)  [DEF-CUS-031]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.
- [x] Task 44: Fix DEF-CUS-032, Comparison of screen 23 counted a reviewer sentence and the second list (P0)  [DEF-CUS-032]
  - Completed: 2026-12-28 - see the test named in the defect register and the closing regression note.

Closing regression of DEF-CUS-018 to 032: 3639 back-end, 1 e2e, 1292 front-end, 48 browser checks, build, Storybook build, type checks, structure checks, audit 0 runtime findings, Semgrep 0. S31 HF fidelity: 11 screens, 11 passed, 0 failed.
