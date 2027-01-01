# TASKS · Sprint S20.4 · Release R10.5 (forms and front-end behaviour)

30 Dec 2026. **Approved by the owner on 1 Jan 2027. In progress:** tasks 0, 2, 4, 5, 6 and 8 done; task 1 drawn and waiting for approval; task 3 waiting for the answer on the sign-in plan; task 7 waiting for task 1. Design and the decisions D1 to D3: `PRD.md`.

[TOC]

## Tasks

- [x] Task 0: Baseline: `check.sh`, end-to-end tests, screen checks and the lint count on the unchanged code (P0)
  - Acceptance: results saved; any red test is reported before building
- [ ] Task 1: Two mock-ups, not-found and crash, English and Hindi, for the owner's approval (P0; DEF-PLT-018, 019)
  - Acceptance: pages under `docs/HF-Mockups/`; no code for these two screens before the approval
- [x] Task 2: Offline queue: failing tests, then start it in the app (P0, security; DEF-CUS-039)
  - Acceptance: a tip saved offline is sent once when the network returns; after sign-out, idle end and kiosk return the device holds nothing; customer B never sends customer A's answers
- [ ] Task 3: Sign-in check in `proxy.ts`: failing tests, then the redirect (P0, security; DEF-CUS-040, per D1 and D2)
  - Acceptance: a signed-in address without a session cookie goes to Session ended; public screens and `/api` are not redirected; headers unchanged; existing security tests unchanged and green
- [x] Task 4: Back after sign-out on a phone shows Session ended (P0; DEF-CUS-047)
  - Acceptance: a failing browser check first; then no empty Menu after Back
- [x] Task 5: zod schemas for registration, code and consent (P0; DEF-CUS-038)
  - Acceptance: every case of the two old schema tests holds with the new schemas; no refusal by the security policy
- [x] Task 6: react-hook-form on the three forms (P0; DEF-CUS-038)
  - Acceptance: screen checks pass with no changed expectation; double tap still sends once; the two packages leave the known list
- [ ] Task 7: Crash page and not-found page from the approved mock-ups, both languages (P1; DEF-PLT-018, 019)
  - Acceptance: the production check reaches both with no refusal by the policy
- [x] Task 8: The 14 lint errors (P1; DEF-CUS-034)
  - Acceptance: `eslint` reports none; the baseline file is empty; story and screen checks pass
- [ ] Task 9: Walk with real data on the production build (P0)
  - Acceptance: result table and screenshots, with the cases of PRD section 4
- [ ] Task 10: Records: LLDs of EPIC-CUS-01 to 03 and EPIC-PLT-01, release plan, register, delivery status (P1)
- [ ] Task 11: Closing checks and walkthrough; stop before any merge (P0)
