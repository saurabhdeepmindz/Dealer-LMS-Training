# TASKS · Sprint S20.7 · Release R10.5 (server data and client state)

30 Dec 2026. **Approved by the owner on 30 Dec 2026, with one addition: synthetic lessons in the local stand-ins.** All tasks built; waiting for the owner's review. Design: `PRD.md`.

[TOC]

## Tasks

- [x] Task 0: Baseline: every test, the UI suite and the lint count, saved (P0)
  - Acceptance: results under `test-results/regression/`; any red test is reported before building
- [x] Task 1: Failing tests of DEF-CUS-036: the rules of PRD section 5 and the clearing of section 4 (P0, security)
  - Acceptance: they fail on today's code for the stated reason; each rule fails on its broken sample
- [x] Task 2: Install the two libraries; query client, provider and test helpers (P0)
  - Acceptance: exact versions; runtime audit 0; production build passes
- [x] Task 3: Shared stores in Zustand: language, session, registration draft, guide card, tenant look, connection status (P0)
  - Acceptance: same storage keys and cleaning; store tests pass
- [x] Task 4: Programme reads and the tip save as queries and mutations: Home, Lesson tip, Stage complete, vehicle picker (P0)
  - Acceptance: `ReadLoader` and `TipSaver` subscriptions gone; invalidation after a save is tested
- [x] Task 5: Sign-in screens: Welcome, Register, Consent, full text, Code (P0)
  - Acceptance: entry and notice are queries; saves are mutations; double taps still send once
- [x] Task 6: Signed-in frame: session, Menu, idle notice, countdowns, Session ended, kiosk return (P0)
  - Acceptance: timing tests pass with the same expectations
- [x] Task 7: Clearing at every end of a session (P0, security)
  - Acceptance: every row of PRD section 4 passes
- [x] Task 8: Full page loads for every move (changed from the router by the owner, 30 Dec 2026) (P1)
  - Acceptance: Back after an end shows nothing of the customer
- [x] Task 9: Stories with the query provider; Storybook builds (P1)
- [x] Task 10: Synthetic lessons in the local stand-ins (local only, refused outside local), then the browser check on the running app, PRD section 7 (P0)
  - Acceptance: result table and screenshots in `test-results/browser/`
- [x] Task 11: Lower the lint baseline and the stack known list (P0)
  - Acceptance: 14 lint errors left, or the difference explained
- [x] Task 12: Step S31: HF fidelity check of all built screens and the production build (P0)
- [x] Task 13: Closing regression twice, `check.sh`, `check_stack.py --manifests`, semgrep, dependency audit, gitleaks, walkthrough, delivery status; stop for the owner's review (P0)
  - Acceptance: no merge into `main` without the owner's yes
