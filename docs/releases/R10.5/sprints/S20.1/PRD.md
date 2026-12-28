# PRD · Sprint S20.1 · Release R10.5 · Database foundation and gates

29 Dec 2026. A defect sprint made with `/prd` (skill `prd-from-lld` v1.15), built with `dev-from-lld` v1.14.

[TOC]

## 1. Overview

The back end has repositories written against an interface with no implementation, and migrations that have never run. This sprint connects the back end to PostgreSQL with ObjectionJS on Knex, as the HLD says, and adds the checks that would have caught the gap.

## 2. Goals

- The HLD technology stack is written as `docs/foundation/stack-map.json` and checked by `check_stack.py`.
- PostgreSQL 16 runs in Docker on the developer computer and in the pipeline.
- Every migration runs up and down.
- Every database repository passes its tests on PostgreSQL.
- A test proves that one tenant cannot read or change another tenant's rows.
- Lint and type check run in the pipeline and refuse a new error.

## 3. Defects

| Defect | Severity | In this sprint |
|---|---|---|
| DEF-PLT-002 No database connection; libraries not installed; migrations cannot run | S1 | fixed and retested |
| DEF-CUS-034 Front-end lint errors; no lint or type check in the pipeline | S4 | the gates only; the errors are fixed up to S20.4, so the defect stays open |

## 4. Architecture

The repository contracts stay. Only the `database.ts` implementations change, from hand-written SQL on `SqlRunner` to ObjectionJS models on Knex. A transaction helper sets the tenant for row-level security before any tenant query. The database user of the application is not a superuser and does not own the tables, so row-level security applies to it.

## 5. Out of scope

Starting the apps and wiring the repositories at run time (S20.2), other HLD libraries of the back end (S20.2), the front end (S20.3 to S20.5), any new feature, AWS.

## 6. Dependencies and risks

- Docker 29.7.2 is running (checked 29 Dec 2026). PostgreSQL in it has not been tried: task 3.
- New packages: `objection`, `knex`, `pg`, `@types/pg` (HLD; owner decision "Follow the HLD").
- The specs of the 23 database repositories assert hand-written SQL. They will be **rewritten** to run on PostgreSQL, not deleted. Approving this task list approves that change to earlier tests.
- The back-end tests then need Docker. The unit suite stays runnable without it; the integration suite is a separate script.

## 7. Tests carried forward

| From | Count that must stay green | Where |
|---|---|---|
| R1 to R10 (S01 to S20) | back end 521 files, 3826 tests; e2e 1; front end 126 files, 1329 tests; 55 browser checks | `npm test`, `npm run test:e2e`, `npm run test:unit`, `npm run test:ux` |

The per-sprint case list is in `docs/modules/*/test-results-index/INDEX.md`. A rewritten repository spec keeps its case names, so the count can be compared.

## 8. Stack check at planning

**NOT CHECKED.** The stack map does not exist yet; it is task 2.
