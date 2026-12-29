# TASKS · Sprint S20.3 · Release R10.5

29 Dec 2026. **Not started.** Only DEF-PLT-011 is broken into tasks; the list is completed and approved before building. It has no new screen.

[TOC]

## DEF-PLT-011 (first)

- [ ] Task 0: Baseline: run every test and save the run (P0)
- [ ] Task 1: Failing tests (P0)
  - Acceptance: through the front-end address, sign-in fails today; a cookie change with another origin and with a sibling subdomain must get 403 through that same address.
- [ ] Task 2: Proposal: the forwarding of `/api`, local and other environments (P0)
  - Acceptance: says which headers pass, how `Origin` stays unchanged and how `ShellProxy` fits.
- [ ] Task 3: REVIEW GATE: the owner reviews the proposal (P0)
- [ ] Task 4: Build the forwarding and set the allowed origin of a local run (P0)
- [ ] Task 5: Retest: register to session read in a browser, and the refusals through the front-end address (P0)
  - Acceptance: DEF-PLT-011 `Verified` or `Reopened`.

## DEF-CUS-036

To be written before the sprint starts.
