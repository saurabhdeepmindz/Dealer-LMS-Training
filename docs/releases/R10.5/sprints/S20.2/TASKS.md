# TASKS · Sprint S20.2 · Release R10.5 (the back end starts)

29 Dec 2026. **Not approved. Nothing is started.** One review gate (task 7). No screen, so no S31 task. No release gate: R10.5 closes in S20.5.

Rules for every task: test first and see it fail; then the security gate (security tests, semgrep, audit, gitleaks); commit naming the defect. No security test is changed without the owner's approval.

[TOC]

## Before the proposals

- [ ] Task 0: Baseline: run every test and save the run (P0)
  - Acceptance: the counts of the PRD, all green. Not green: the sprint stops.
- [ ] Task 1: Failing tests of the defects (P0)
  - Defect: DEF-PLT-001, DEF-PLT-005
  - Tests first: each of the 7 apps starts and answers a health check; register, code, sign in and a signed-in read through `customer-api` on PostgreSQL; a public route is not refused; a request of one tenant reads nothing of another
  - Acceptance: all fail today for the reasons in the register.

## Fix proposals (no code on main)

- [ ] Task 2: Proposal A: start-up (P0)
  - Defect: DEF-PLT-001
  - Acceptance: `main.ts` per app with `SecureBootstrap` and the settings checks; the two health routes of `public.v1.json`.
- [ ] Task 3: Proposal B: wiring (P0)
  - Defect: DEF-PLT-001
  - Acceptance: a table of every port with its local provider; which stand-ins exist, each refused outside `local`; `AuditWriter` is given the `TransactionHelper`.
- [ ] Task 4: Proposal C: the tenant of each request and each job (P0)
  - Defect: DEF-PLT-005
  - Acceptance: every route and job listed with where its tenant comes from; public routes; the two contract points (PRD question 3).
- [ ] Task 5: Proposal D: the libraries of the HLD (P1)
  - Defect: DEF-PLT-003
  - Acceptance: per library, what it replaces, which contracts and security tests are touched; no security check gets weaker.
- [ ] Task 6: LLD sections and pseudo-code copies for proposals A to D (P0)
- [ ] Task 7: REVIEW GATE: the owner reviews proposals A to D (P0)
  - Acceptance: Accepted or Changes needed. **Building stops here until the owner answers.**

## Merge (after acceptance)

- [ ] Task 8: Start-up of `customer-api` with health check (P0) · DEF-PLT-001
- [ ] Task 9: Start-up of the other 6 apps (P0) · DEF-PLT-001
- [ ] Task 10: Database and repository wiring in the app modules (P0) · DEF-PLT-001
- [ ] Task 11: Local stand-ins, Redis in the compose file, synthetic seed data (P0) · DEF-PLT-001
  - Acceptance: a start with a stand-in outside `local` is refused.
- [ ] Task 12: Tenant context for requests; guards, interceptor order, public routes (P0) · DEF-PLT-005
- [ ] Task 13: Jobs: `forTenant` with `TenantContext.run`; the audit chain check includes `PLATFORM_TENANT_ID` (P0) · DEF-PLT-005
- [ ] Task 14: Register and sign in work through the API on PostgreSQL (P0) · DEF-PLT-001, DEF-PLT-005
  - Acceptance: the journey of task 1 passes against started apps.
- [ ] Task 15: Validation and API documentation: class-validator, class-transformer, @nestjs/swagger (P1) · DEF-PLT-003
- [ ] Task 16: Password hashing and tokens: argon2, @nestjs/jwt (P1) · DEF-PLT-003
- [ ] Task 17: Logging: nestjs-pino, with the same masking (P1) · DEF-PLT-003
- [ ] Task 18: Remove the starter application in `backend/src` (P2) · DEF-PLT-001
  - Acceptance: only after task 14 is green (PRD question 5).

## Close

- [ ] Task 19: Retest DEF-PLT-001, 003 and 005 (P0)
  - Acceptance: `Verified` or `Reopened` in the register.
- [ ] Task 20: Closing regression run twice, `check.sh`, `check_stack.py --manifests`, apps started, walkthrough, delivery status (P0)
  - Acceptance: stop for the owner's review.
