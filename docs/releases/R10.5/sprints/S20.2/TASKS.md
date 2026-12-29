# TASKS · Sprint S20.2 · Release R10.5 (the back end starts)

29 Dec 2026. **Approved by the owner on 29 Dec 2026. The [review gate](REVIEW-task7.md) was passed on 29 Dec 2026: proposals A, B, C and E accepted with conditions, DEF-PLT-010 agreed.** One review gate (task 7). No screen, so no S31 task. No release gate: R10.5 closes in S20.5.

Rules for every task: test first and see it fail; then the security gate (security tests, semgrep, audit, gitleaks); commit naming the defect. No security test is changed without the owner's approval.

[TOC]

## Before the proposals

- [x] Task 0: Baseline: run every test and save the run (P0)
  - Acceptance: the counts of the PRD, all green. Not green: the sprint stops.
- [x] Task 1: Failing tests of the defects (P0)
  - Defect: DEF-PLT-001, DEF-PLT-005, DEF-PLT-007, DEF-PLT-009
  - Tests first: each of the 7 apps starts and answers its health routes; register, code, sign in and a signed-in read through `customer-api` on PostgreSQL; a public route is not refused; a request of one tenant reads nothing of another; the pipeline rules file exists; the outbox repository takes no `SqlRunner`
  - Acceptance: all fail today for the reasons in the register.

## Fix proposals (no code on main)

- [x] Task 2: Proposal A: start-up (P0)
  - Defect: DEF-PLT-001
  - Acceptance: `main.ts` per app with `SecureBootstrap` and the settings checks; the two health routes of `public.v1.json`.
- [x] Task 3: Proposal B: wiring and stand-ins (P0)
  - Defect: DEF-PLT-001
  - Acceptance: a table of every port with its local provider; every stand-in listed with the test that proves it is refused outside `local`; `AuditWriter` is given the `TransactionHelper`.
- [x] Task 4: Proposal C: the tenant of each request and each job (P0)
  - Defect: DEF-PLT-005
  - Acceptance: every route and job listed with where its tenant comes from; public routes; the consent notice and token refresh contract points.
- [x] Task 5: Proposal E: the pipeline secret scan and the outbox handle (P0)
  - Defect: DEF-PLT-007, DEF-PLT-009
  - Acceptance: the exact security test change and the exact contract change are shown.
- [x] Task 6: LLD sections and pseudo-code copies for proposals A, B, C and E (P0)
- [x] Task 7: REVIEW GATE: the owner reviews proposals A, B, C and E (P0)
  - Acceptance: Accepted or Changes needed. **Building stops here until the owner answers.**

## Merge (after acceptance)

- [x] Task 8: Start-up of `customer-api` with health check (P0) · DEF-PLT-001
- [x] Task 9: Start-up of the other 6 apps (P0) · DEF-PLT-001
- [x] Task 10: Database and repository wiring in the app modules (P0) · DEF-PLT-001
- [x] Task 11: Local stand-ins, Redis in the compose file, synthetic seed data (P0) · DEF-PLT-001
  - Acceptance: a start with a stand-in outside `local` is refused.
- [x] Task 12: Tenant context for requests; guards, interceptor order, public routes (P0) · DEF-PLT-005
- [x] Task 13: Jobs: `forTenant` with `TenantContext.run`; the audit chain check includes `PLATFORM_TENANT_ID` (P0) · DEF-PLT-005
- [x] Task 14: Register and sign in work through the API on PostgreSQL (P0) · DEF-PLT-001, DEF-PLT-005
  - Acceptance: the journey of task 1 passes against started apps.
- [x] Task 15: Pipeline secret scan: rules file path and its test (P0) · DEF-PLT-007
- [x] Task 16: Outbox repository without the `SqlRunner` handle (P1) · DEF-PLT-009
- [x] Task 17: Remove the starter application in `backend/src` (P2) · DEF-PLT-001
  - Acceptance: only after task 14 is green.

- [x] Task 18: Cookie sign-in: guards read the `access_token` cookie; refresh cookie name `refresh_token` (P0) · DEF-PLT-010
- [x] Task 19: Refresh: tenant part of the value untrusted until a session row is found; route made public (P0) · DEF-PLT-010
  - Acceptance: on PostgreSQL a changed, badly formed or reserved platform tenant id gets 401 and writes nothing; a reused value still ends the session family.
- [x] Task 20: State-changing requests signed in by cookie are refused from an origin that is not allowed, another subdomain included (P0) · DEF-PLT-010
  - Acceptance: shown on a started application. A contract or security test change is shown to the owner first.
- [x] Task 21: Front end: `consent.service` sends the dealer token, with its tests (P0) · DEF-PLT-005

Tasks 18 to 21 are built before task 14, which needs them.

## Close

- [x] Task 22: Retest DEF-PLT-001, 005, 007, 009 and 010 (P0)
  - Acceptance: `Verified` or `Reopened` in the register.
- [x] Task 23: Closing regression run twice, `check.sh`, `check_stack.py --manifests`, apps started, walkthrough, delivery status (P0)
  - Acceptance: stop for the owner's review.

## Closing numbers (29 Dec 2026)

| Check | Result |
|---|---|
| Back-end unit | 4,117 pass, twice (baseline 3,725) |
| Integration on PostgreSQL | 246 pass, twice (baseline 230) |
| Front-end unit | 1,329 pass, twice |
| UI (Playwright) | 55 pass |
| End-to-end | 2 pass (the starter's one test was replaced) |
| `check.sh` | PASS, secret scan included |
| HLD stack | 48 known failures, 0 new; `check_stack.py --manifests` reports the 11 known missing libraries |
| Semgrep `p/default`, `p/secrets` | 0 findings on the changed files |
| `npm audit` | 0 runtime; 5 development only (DEF-PLT-004) |

`check.sh` did not run the front-end unit tests (DEF-PLT-012). It now runs `test:unit`; the rerun before the merge is in `check-after-DEF-PLT-012.log`.

