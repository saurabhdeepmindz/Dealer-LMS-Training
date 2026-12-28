# TASKS · Sprint S20.1 · Release R10.5 (database foundation and gates)

29 Dec 2026. Waiting for the owner to read this list. 25 tasks, one review gate (task 12). No screen, so no S31 task. No release gate: R10.5 closes in S20.5.

Rules for every task: test first and see it fail; then the security gate (security tests, scan, audit, secrets); commit naming the defect.

[TOC]

## Tasks

- [ ] Task 1: Baseline: run every test of R1 to R10 and save the run (P0)
  - Defect: none (regression)
  - Tests first: none
  - Files: `test-results/regression/<date>_baseline/`
  - Acceptance: 521 back-end files and 3826 tests, e2e 1, 1329 front-end tests and 55 browser checks pass. Not green: the sprint stops.

- [ ] Task 2: Stack map from the HLD and first stack check (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: the map must FAIL on today's code for the missing ORM and packages
  - Files: `docs/foundation/stack-map.json`
  - Acceptance: `check_stack.py --manifests` runs; every failure is listed in the result note as the starting point; a failure with no defect is logged in the register.

- [ ] Task 3: Check that PostgreSQL 16 runs in Docker (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: a smoke script that fails when no database answers
  - Files: `source-code/docker/compose.dev.yaml`, `source-code/.env.example`, `source-code/backend/scripts/db-check.cjs`
  - Security: A05 · least rights; secrets from the environment
  - Acceptance: The container starts healthy, the version is 16, a role that is not superuser and not owner is refused another tenant's row by a sample row-level policy. No password in the repository. If it fails, stop and report.

- [ ] Task 4: LLD section "3a. Libraries from the HLD" and database items: EPIC-PLT-01 and PLT-02 (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: `check_stack.py --lld` fails before the section exists
  - Files: the two LLDs (old versions to `archive/`)
  - Acceptance: Both LLDs name objection, knex and pg where their rules apply.

- [ ] Task 5: The same for EPIC-CUS-01, 02 and 03 (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: as task 4
  - Files: three LLDs
  - Acceptance: as task 4

- [ ] Task 6: The same for EPIC-CUS-04, 05, 06 and 07 (P0)
  - Defect: DEF-PLT-002 · S1 · Design · PA-03
  - Tests first: as task 4
  - Files: four LLDs
  - Acceptance: as task 4. LLDs of unbuilt modules get the section when their story is planned.

- [ ] Task 7: Integration test harness on a real database (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: one test that fails because no connection exists
  - Files: `source-code/backend/vitest.config.int.ts`, `source-code/backend/tests/integration/db.world.ts`, `npm run test:int`
  - Acceptance: Each run gets an empty database, uses synthetic data only and removes it.

- [ ] Task 8: Failing tests of the defect: migrations, one repository, tenant isolation (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the three tests themselves, seen failing for the reason in the register
  - Files: `source-code/backend/tests/integration/`; red run in `test-results/integration/`
  - Security: A01 · AC-SEC tenant isolation · reuse TenantPolicyBuilder, RlsSessionService
  - Acceptance: All three fail because nothing connects.

- [ ] Task 9: Fix proposal A: packages, settings, connection, tenant transaction (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: `docs/defects/fixes/DEF-PLT-002/` (LLD and pseudo-code copy with `<mark class="fix">` and `@fix` tags)
  - Acceptance: Status `Fix proposed`; no code on main.

- [ ] Task 10: Fix proposal B: migrations and row-level security (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: the same folder
  - Acceptance: Covers the 19 migrations, real timestamp names, order, up and down.

- [ ] Task 11: Fix proposal C: the 23 repositories as ObjectionJS models on Knex (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none (proposal)
  - Files: the same folder
  - Acceptance: Each repository keeps its contract; the changed specs are listed.

- [ ] Task 12: REVIEW GATE: the owner reviews proposals A, B and C (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: none
  - Files: review notes in the fix folder
  - Acceptance: Accepted or Changes needed. **Building stops here until the owner answers.**

- [ ] Task 13: Merge A: install objection, knex, pg; database settings; connection (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: task 8 connection test
  - Files: `source-code/backend/package.json`, `config/database.ts`, `libs/database/src/`
  - Security: A02, A05 · reuse DatabaseTlsConfig
  - Acceptance: TLS settings of `DatabaseTlsConfig` used; audit 0; no secret in code.

- [ ] Task 14: Merge A: transaction helper that sets the tenant (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: tenant isolation test
  - Files: `libs/database/src/services/`
  - Security: A01 · reuse RlsSessionService, TransactionHelper
  - Acceptance: A query without a tenant returns no tenant row; the setting does not survive the transaction on a pooled connection.

- [ ] Task 15: Merge B: migrations with timestamp names, run up and down (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: migration test
  - Files: `source-code/backend/migrations/`, `knexfile.ts`, `npm run migrate`
  - Security: A01 · row-level policy on every tenant table
  - Acceptance: Up, down, up on an empty database; every tenant-owned table has a policy.

- [ ] Task 16: Merge C: repositories of database, audit and core (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 17: Merge C: repositories of identity, first half (customer, registration, consent, one-time code) (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 5 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 18: Merge C: repositories of identity, second half (credential, password history, reset link, session, second step, sign-in attempts) (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 6 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 19: Merge C: repositories of learning (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 20: Merge C: repositories of assessment (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 21: Merge C: repositories of certificates (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the 3 repository specs rewritten to run on PostgreSQL, seen failing
  - Files: their models, `database.ts` and specs
  - Security: A03 · parameterised queries only
  - Acceptance: Same case names as before; all pass on PostgreSQL; hostile text stays text.

- [ ] Task 22: Lint and type check scripts that refuse a new error (P0)
  - Defect: DEF-CUS-034 · S4 · Coding · PA-04
  - Tests first: a check that fails on a deliberately added error
  - Files: `package.json` of both sides, a committed count of today's errors that may only fall
  - Acceptance: Passes on today's code; fails on one new error.

- [ ] Task 23: Pipeline and local gate run the new checks (P0)
  - Defect: DEF-CUS-034 · PA-04; DEF-PLT-002 · PA-03
  - Tests first: a structure test of the pipeline file
  - Files: `source-code/Jenkinsfile`, `source-code/scripts/check.sh`
  - Acceptance: Lint, type check, `check_stack.py` and the integration suite (with a PostgreSQL service) are steps. The pipeline itself has no server here, so it is marked NOT RUN.

- [ ] Task 24: Retest DEF-PLT-002 (P0)
  - Defect: DEF-PLT-002 · S1 · Design
  - Tests first: the tests of task 8
  - Files: `test-results/integration/`
  - Acceptance: Status `Verified` or `Reopened` in the register.

- [ ] Task 25: Closing regression, stack check and sprint close (P0)
  - Defect: all of the above
  - Tests first: none
  - Files: `test-results/regression/<date>_closing/`, `summary.md`, `WALKTHROUGH.md`
  - Acceptance: The baseline set and the integration suite pass, run twice; migrations run up and down; `check_stack.py --manifests` result shown (failures that belong to later sprints are listed with their defects); apps started: none can until S20.2 (DEF-PLT-001); delivery status refreshed.
