# TASKS · Sprint S20.10 · Release R10.5 (the production build runs its screens)

30 Dec 2026. **Approved by the owner on 30 Dec 2026.** Design: `PRD.md`.

[TOC]

## Tasks

- [ ] Task 0: Baseline: `check.sh`, end-to-end tests and screen checks on the unchanged code (P0)
  - Acceptance: results under `test-results/regression/`; any red test is reported before building
- [ ] Task 1: The production check, run on the unchanged app code (P0, security)
  - Acceptance: it fails because the scripts are refused; the output is saved
- [ ] Task 2: The fix: render each page per request; remove the two blank lines (P0)
  - Acceptance: the check passes; the policy header and the security tests are unchanged
- [ ] Task 3: The check joins `scripts/check.sh`, with its own tests of the rules (P0)
  - Acceptance: a run of the gate shows the step; a page file with no entry, a loosened policy, a repeated nonce and a cacheable answer each fail
- [ ] Task 4: Walk the screens with real data on the production build (P0)
  - Acceptance: result table and screenshots in `test-results/browser/`
- [ ] Task 5: Records: LLD-EPIC-PLT-01, release plan and release record (speed under load not measured), defect register, delivery status (P1)
- [ ] Task 6: Closing checks and walkthrough; stop before any merge (P0)
