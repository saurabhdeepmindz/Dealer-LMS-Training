# TASKS · Sprint S20.1 · Release R10.5 (database foundation and gates)

29 Dec 2026. Approved by the owner on 29 Dec 2026 with the conditions below; build tasks 1 to 11 and stop at task 12. 25 tasks, one review gate (task 12). No screen, so no S31 task. No release gate: R10.5 closes in S20.5.

Rules for every task: test first and see it fail; then the security gate (security tests, scan, audit, secrets); commit naming the defect.

[TOC]

## Owner's conditions (29 Dec 2026)

| # | Condition | Tasks |
|---|---|---|
| C1 | Repositories move to ObjectionJS models on Knex, contracts unchanged | 11, 16 to 21 |
| C2 | Rewritten tests keep the same case names and check at least as much; no case dropped or skipped | 11, 16 to 21, 25 |
| C3 | Application and tests connect as a database user that is not a superuser and not the table owner; row-level security is proven on the real tables | 3, 7, 8, 14, 15, 24 |
| C4 | Migrations get real timestamp names | 10, 15 |
| C5 | The LLD update also covers EPIC-CUS-04 onwards, as the plan says | 4 to 6 |
| C6 | `check_stack.py` is added to `make check` | 2 |

## Tasks

- [x] Task 1: Baseline: run every test of R1 to R10 and save the run (P0)
  - Defect: none (regression)
  - Tests first: none
  - Files: `test-results/regression/<date>_baseline/`
  - Acceptance: 521 back-end files and 3826 tests, e2e 1, 1329 front-end tests and 55 browser checks pass. Not green: the sprint stops.
  - Result: Done 29 Dec 2026. All green; one front-end test timed out under load in the first run and passed alone and in a full rerun.

- [x] Task 2: Stack map from the HLD and first stack check (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: the map must FAIL on today's code for the missing ORM and packages
  - Files: `docs/foundation/stack-map.json`, `source-code/scripts/check_stack.py`, `check-stack.sh` step in `source-code/scripts/check.sh`, the list of known failures
  - Acceptance: `check_stack.py --manifests` runs; every failure is listed in the result note as the starting point; a failure with no defect is logged in the register. `make check` (`scripts/check.sh`) runs it: known failures are printed every time with their defects and a new one fails; the list may only get shorter (C6).
  - Result: Done 29 Dec 2026. 82 known failures, each with a defect (`source-code/scripts/stack-known-failures.txt`). `check.sh` still ends FAIL on front-end lint (DEF-CUS-034).

- [x] Task 3: Check that PostgreSQL 16 runs in Docker (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: a smoke script that fails when no database answers
  - Files: `source-code/docker/compose.dev.yaml`, `source-code/.env.example`, `source-code/backend/scripts/db-check.cjs`
  - Security: A05 · least rights; secrets from the environment
  - Acceptance: The container starts healthy, the version is 16, a role that is not superuser and not owner is refused another tenant's row by a sample row-level policy. No password in the repository. If it fails, stop and report. The application role is not a superuser and owns no table (C3).
  - Result: Done 29 Dec 2026. PostgreSQL 16 healthy on 127.0.0.1:55440; 8 of 8 checks pass.
  - Note: The passwords file is `.env` at the repository root (moved from `source-code/` in task 7: the environment gate refuses it there).

- [x] Task 4: LLD section "3a. Libraries from the HLD" and database items: EPIC-PLT-01 and PLT-02 (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: `check_stack.py --lld` fails before the section exists
  - Files: the two LLDs (old versions to `archive/`)
  - Acceptance: Both LLDs name objection, knex and pg where their rules apply.
  - Result: Done 29 Dec 2026.

- [x] Task 5: The same for EPIC-CUS-01, 02 and 03 (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: as task 4
  - Files: three LLDs
  - Acceptance: as task 4
  - Result: Done 29 Dec 2026.

- [x] Task 6: The same for EPIC-CUS-04 onwards: CUS-04 to 07 and every later LLD (CNT, TEN, TNT, STF, RWD, DLR, INT) (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: as task 4
  - Files: all LLDs from EPIC-CUS-04 on (old versions to `archive/`)
  - Acceptance: as task 4, for every LLD (C5).
  - Result: Done 29 Dec 2026. 25 LLDs have section 3a; library check of the LLDs passes (red run saved).

- [x] Task 7: Integration test harness on a real database (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: one test that fails because no connection exists
  - Files: `source-code/backend/vitest.config.int.ts`, `source-code/backend/tests/integration/db.world.ts`, `npm run test:int`
  - Acceptance: Each run gets an empty database, uses synthetic data only and removes it. The suite connects as that application role, never as the owner (C3).
  - Result: Done 29 Dec 2026. 3 of 3 pass; `pg` added as a development dependency.

- [x] Task 8: Failing tests of the defect: migrations, one repository, tenant isolation (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the three tests themselves, seen failing for the reason in the register
  - Files: `source-code/backend/tests/integration/`; red run in `test-results/integration/`
  - Security: A01 · AC-SEC tenant isolation · reuse TenantPolicyBuilder, RlsSessionService
  - Acceptance: All three fail because nothing connects. The isolation test runs against the real tables made by our migrations (C3).
  - Result: Done 29 Dec 2026. Red as expected. Test data proven against the current table definitions (25 of 25).

- [x] Task 9: Fix proposal A: packages, settings, connection, tenant transaction (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: `docs/defects/fixes/DEF-PLT-002/` (LLD and pseudo-code copy with `<mark class="fix">` and `@fix` tags)
  - Acceptance: Status `Fix proposed`; no code on main.
  - Result: Done 29 Dec 2026. `docs/defects/fixes/DEF-PLT-002/PROPOSAL-A.md`.

- [x] Task 10: Fix proposal B: migrations and row-level security (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: the same folder
  - Acceptance: Covers the 19 migrations, real timestamp names, order, up and down.
  - Result: Done 29 Dec 2026. `PROPOSAL-B.md`.

- [x] Task 11: Fix proposal C: the 23 repositories as ObjectionJS models on Knex (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: the same folder
  - Acceptance: Each repository keeps its contract; the changed specs are listed.
  - Result: Done 29 Dec 2026. `PROPOSAL-C.md` (23 repositories, 131 spec cases).

- [x] Task 12: REVIEW GATE: the owner reviews proposals A, B and C (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none
  - Files: review notes in the fix folder
  - Acceptance: Accepted or Changes needed. **Building stops here until the owner answers.**
  - Done 29 Dec 2026: A and B accepted, C with a condition; Q1 to Q5 answered (`DECISIONS-LOG.md`).

- [x] Task 13: Merge A: install objection, knex, pg; database settings; connection (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: task 8 connection test
  - Files: `source-code/backend/package.json`, `config/database.ts`, `libs/database/src/`
  - Security: A02, A05 · reuse DatabaseTlsConfig
  - Acceptance: TLS settings of `DatabaseTlsConfig` used; audit 0; no secret in code.
  - Done: `knex` 3.3.0, `objection` 3.9.6, `pg` 8.23.1 saved exact; runtime audit 0.

- [x] Task 14: Merge A: transaction helper that sets the tenant (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: tenant isolation test
  - Files: `libs/database/src/services/`
  - Security: A01 · reuse RlsSessionService, TransactionHelper
  - Acceptance: A query without a tenant returns no tenant row; the setting does not survive the transaction on a pooled connection.
  - Done: `tests/integration/connection.int.ts`.

- [x] Task 15: Merge B: migrations with timestamp names, run up and down (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: migration test
  - Files: `source-code/backend/migrations/`, `knexfile.ts`, `npm run migrate`
  - Security: A01 · row-level policy on every tenant table
  - Acceptance: Up, down, up on an empty database; every tenant-owned table has a policy. Row-level security is proven on every real tenant table as the application role (C3).
  - Done: 20 migrations (19 renamed, 1 for the jobs role); Q4 included; `npm run db:migrate` and `db:rollback` run on the developer database.

**Tasks 16 to 21 done (29 Dec 2026):** merged with the owner's approval of S1, S2 and the `SmsSendJob.onDeadLetter` change. Gate: `test-results/security/gate-tasks16-21.md`.

- [x] Task 16: Merge C: repositories of database, audit and core (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 17: Merge C: repositories of identity, first half (customer, registration, consent, one-time code) (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 5 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 18: Merge C: repositories of identity, second half (credential, password history, reset link, session, second step, sign-in attempts) (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 6 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 19: Merge C: repositories of learning (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 20: Merge C: repositories of assessment (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 21: Merge C: repositories of certificates (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text. Contract unchanged; each rewritten case checks at least as much as before; none dropped or skipped (C1, C2).

- [x] Task 22: Lint and type check scripts that refuse a new error (P0)
  - Defect: DEF-CUS-034 · S4 · Coding · PA-04
  - Tests first: a check that fails on a deliberately added error
  - Files: `package.json` of both sides, a committed count of today's errors that may only fall
  - Acceptance: Passes on today's code; fails on one new error.

- [x] Task 23: Pipeline and local gate run the new checks (P0)
  - Defect: DEF-CUS-034 · PA-04; DEF-PLT-002 · PA-03
  - Tests first: a structure test of the pipeline file
  - Files: `source-code/Jenkinsfile`, `source-code/scripts/check.sh`
  - Acceptance: Lint, type check, `check_stack.py` and the integration suite (with a PostgreSQL service) are steps. The pipeline itself has no server here, so it is marked NOT RUN.

- [x] Task 24: Retest DEF-PLT-002 (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the tests of task 8
  - Files: `test-results/integration/`
  - Acceptance: Status `Verified` or `Reopened` in the register.

- [x] Task 25: Closing regression, stack check and sprint close (P0)
  - Defect: all of the above
  - Tests first: none
  - Files: `test-results/regression/<date>_closing/`, `summary.md`, `WALKTHROUGH.md`
  - Acceptance: The baseline set and the integration suite pass, run twice; migrations run up and down; `check_stack.py --manifests` result shown (failures that belong to later sprints are listed with their defects); apps started: none can until S20.2 (DEF-PLT-001); delivery status refreshed.
