# PRD · Sprint S03 · Release R2

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S03 is the first sprint of release R2 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 0, foundation part 3). It builds the platform security classes that the customer epic CUS-01 reuses and that the later foundation sprints call: the access guard and tenant isolation (US-PLT01-001), the status-step and repeat-request guard (US-PLT01-005), the transaction helper and outbox (US-PLT01-006), secret hashing and token making (US-PLT01-008), sessions (US-PLT01-010) and the tamper-evident audit trail (US-PLT01-012). The six stories need cards of each other (for example the route guard needs the access token service and the audit writer, while those need the tenant policy builder of 001), so they cannot be split; the owner accepted the long sprint (67 cards). R2 is the next release after R1, so this `/prd` run also makes `docs/releases/R2/RELEASE.md`.

| Item | Value |
|---|---|
| Release | R2 (S03, S04) |
| Epic | EPIC-PLT-01 Security baseline |
| Stories | US-PLT01-001, US-PLT01-005, US-PLT01-006, US-PLT01-008, US-PLT01-010, US-PLT01-012 |
| Cards | 67 (001: 18, 005: 9, 006: 8, 008: 10, 010: 12, 012: 10) |
| New test cases | 18 (all security `S` tests: 5 + 3 + 2 + 2 + 4 + 2) |
| Tests carried forward | 502 of S01 and S02 (25 of them `S` tests) |
| Front end | none; back end, database migration, pipeline-script and document files only |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-PLT01-001 · Platform refuses callers without the right, and keeps every tenant's records apart

User story: As a platform administrator, I want every protected route to check role, tenant and unit and every route to be on a written list, so that no caller reaches data or an action that is not theirs.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-001-01 | AC-SEC-PLT-01 | Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. | TC-PLT01-001-S01 | 001-BE-01, 001-BE-02, 001-BE-03, 001-BE-15, 001-BE-16 |
| AC-US-PLT01-001-02 | AC-SEC-PLT-02 | Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. | TC-PLT01-001-S02 | 001-BE-08, 001-BE-09, 001-BE-10, 001-BE-11, 001-BE-12, 001-BE-18 |
| AC-US-PLT01-001-03 | AC-SEC-PLT-03 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-PLT01-001-S03 | 001-BE-01, 001-BE-04, 001-BE-06, 001-BE-13, 001-BE-14, 001-BE-17 |
| AC-US-PLT01-001-04 | AC-SEC-PLT-04 | Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged. | TC-PLT01-001-S04 | 001-BE-05 |
| AC-US-PLT01-001-05 | AC-SEC-PLT-05 | Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. | TC-PLT01-001-S05 | 001-BE-04, 001-BE-07 |

### US-PLT01-005 · Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

User story: As a Platform developer, I want a status-transition guard, repeat protection and a threat note per sensitive flow, so that no one can skip a step or double an action.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-005-01 | AC-SEC-PLT-20 | Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. | TC-PLT01-005-S01 | 005-BE-01, 005-BE-02, 005-BE-06 |
| AC-US-PLT01-005-02 | AC-SEC-PLT-21 | Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. | TC-PLT01-005-S02 | 005-BE-03, 005-BE-04, 005-BE-05, 005-BE-07 |
| AC-US-PLT01-005-03 | AC-SEC-PLT-23 | Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. | TC-PLT01-005-S03 | 005-IN-01, 005-IN-02 |

### US-PLT01-006 · Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

User story: As a Platform developer, I want one transaction helper and an outbox, so that a failed step undoes the earlier writes and no cache clear, mail or session revoke happens before the commit.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-006-01 | AC-SEC-PLT-25 | Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. | TC-PLT01-006-S01 | 006-BE-01, 006-BE-07 |
| AC-US-PLT01-006-02 | AC-SEC-PLT-26 | Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value. | TC-PLT01-006-S02 | 006-BE-01, 006-BE-02, 006-BE-03, 006-BE-04, 006-BE-05, 006-BE-06, 006-BE-08 |

### US-PLT01-008 · Platform stores secrets as salted hashes and makes every token from a secure random source

User story: As a Platform developer, I want one hashing and random helper, so that no password or token is stored in the clear and none can be guessed.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-008-01 | AC-SEC-PLT-08 | Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. | TC-PLT01-008-S01 | 008-BE-02, 008-BE-03, 008-BE-04, 008-BE-05, 008-BE-06, 008-BE-07, 008-BE-08, 008-BE-09 |
| AC-US-PLT01-008-02 | AC-SEC-PLT-12 | Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule. | TC-PLT01-008-S02 | 008-BE-01, 008-BE-03, 008-IN-01 |

### US-PLT01-010 · Platform ends sessions on time, rotates refresh values and ends every session in one shared way

User story: As a customer, I want my session to end when I am idle or sign out and a stolen value to stop working, so that no one else can use my session.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-010-01 | AC-SEC-PLT-41 | Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. | TC-PLT01-010-S01 | 010-BE-01, 010-BE-02, 010-BE-05, 010-BE-08, 010-BE-09, 010-BE-10, 010-BE-12 |
| AC-US-PLT01-010-02 | AC-SEC-PLT-43 | Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid. | TC-PLT01-010-S02 | 010-BE-02, 010-BE-07 |
| AC-US-PLT01-010-03 | AC-SEC-PLT-46 | Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. | TC-PLT01-010-S03 | 010-BE-03, 010-BE-04, 010-BE-11, 010-BE-12 |
| AC-US-PLT01-010-04 | AC-SEC-PLT-47 | Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function. | TC-PLT01-010-S04 | 010-BE-04, 010-BE-06, 010-BE-09 |

### US-PLT01-012 · Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change

User story: As a tenant administrator, I want who did what, when and with what result recorded where it cannot be altered, so that I can read what happened to my tenant's data.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-012-01 | AC-SEC-PLT-50 | Given the audit log, when a past entry is changed or removed, then the change is detected. | TC-PLT01-012-S01 | 012-BE-04, 012-BE-05, 012-BE-07, 012-BE-09, 012-BE-10 |
| AC-US-PLT01-012-02 | AC-SEC-PLT-55 | Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written. | TC-PLT01-012-S02 | 012-BE-01, 012-BE-02, 012-BE-03, 012-BE-06, 012-BE-07, 012-BE-08, 012-BE-10 |


## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (v0.1), slices 1, 5, 6, 8, 10 and 12; section 7a (OWASP control table) for the controls. The sub-task documents are `docs/modules/PLT/subtasks/EPIC-PLT-01/SUBTASKS-US-PLT01-0{01,05,06,08,10,12}-v0.1.md`.

Pseudo-code already copied into `source-code/backend` by this `/prd` run (64 TypeScript files; copy log `source-code/docs/pseudo-copy-log.csv`; the script was run with `--only backend/` once per story, as in S01 and S02; every dry run said "needs review 0"):

| Story | Files copied | Not copied by the script (written by the cards from the pseudo-code path) |
|---|---|---|
| US-PLT01-001 | 18 | none |
| US-PLT01-005 | 7 | `scripts/security-gates/threat-note-template.md` (card IN-01), `scripts/security-gates/check-threat-notes.cjs` (card IN-02) |
| US-PLT01-006 | 8 | none |
| US-PLT01-008 | 9 | `infra/semgrep/random-rules.yml` (card IN-01) |
| US-PLT01-010 | 12 | none |
| US-PLT01-012 | 10 | none |

`check_pseudo.py` printed PASS for all 64 copied files (64 of 64). The five migration files keep the name the LLD gives them (`YYYYMMDDHHmm_create_<table>.ts`); the real time stamp is a choice for `/dev` and is recorded in the DECISIONS-LOG. The copied `tests/api/route-inventory.spec.ts` is pseudo-code with no test suite yet; the baseline run excludes it by name (see Tests carried forward).

## 4. Out of scope

- Every other story of the release plan. In particular the rest of PLT-01 (US-PLT01-002, 003, 004 in S04, US-PLT01-009 in S05), PLT-02 (the tenant resolver, planned in S05) and the customer epics from S06.
- Wiring of the new guards, interceptors and the audit interceptor into the routes of other modules: each later story does it. `SecureBootstrap.apply` (S02) takes the route guard, session guard and idempotency interceptor as optional slots; the app wiring that fills them is outside this sprint.
- Real database, cache, key service and outside-system wiring: the repositories are contracts with in-memory fakes, and the key service has a minimal interface with a fake (no new npm package).
- Production code and tests: this file only plans them (`/dev` builds).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of PLT-01 (story number 000) | none exist | none needed |
| Cards of S01 and S02 that S03 cards call | done: ST-PLT01-007-BE-04 FailClosedRunner (S01), ST-PLT01-011-BE-02 LogMasker (S01), ST-PLT01-014-BE-01 SecurityConfig (S02), ST-PLT01-016-BE-04 RetryPolicy (S02) | reused as built; nothing to build first |
| Cards of other stories inside S03 | 001-BE-01 needs 010-BE-01 and 012-BE-01; 001-BE-05 needs 012-BE-01 and 005-BE-01; 005-BE-07, 006-BE-08, 008-BE-09, 010-BE-12 and 012-BE-10 need 001-BE-12; 006-BE-01 needs 001-BE-11; 010-BE-03 needs 008-BE-03; 010-BE-06 needs 006-BE-01 and 012-BE-01 | one build order across the stories in `TASKS.md`: a card comes after every card it calls; the closing card of each story comes last for its story |
| Platform classes to Reuse from PLT-02 (tenant resolver, planned in S05) | not built | no stand-in is invented beyond what the LLD names: {blue}where a card needs the tenant, it reads it through `TenantContext` and a port with an in-memory fake, and the choice is recorded in the DECISIONS-LOG{/blue} |
| TBD-Future (real database, Redis, KMS, Terraform, Docker, Jenkins, Semgrep) | no binaries or server here | the repositories are contracts with in-memory fakes; migrations and rule files are checked by tests that read the file, as in S01 and S02 |
| No new npm package | rule | if a card truly needs one, stop and report; use a minimal interface and an in-memory fake |

## 6. Tests carried forward

All 502 tests of S01 and S02 must stay green (baseline of S03, Task 0; sources: `docs/releases/R1/sprints/S01/test-results/summary.md`, `docs/releases/R1/sprints/S02/test-results/summary.md` and the release run `docs/releases/R1/test-results/regression/2026-12-27_release/`). 25 of them are security (`S`) tests: TC-PLT01-011-S01 to S04, 013-S01 to S03, 007-S01 and S02, 014-S01 to S06, 016-S01 to S03, 015-S01 to S07.

| Earlier sprint | Story | Test file | Tests | Where they run |
|---|---|---|---|---|
| S01 | US-PLT01-007 | `libs/infrastructure/src/adapters/redis-cache.adapter.spec.ts` | 8 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/infrastructure/src/ports/cache.port.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/errors/check-failed.exception.spec.ts` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/errors/rate-limited.exception.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/guards/rate-limit.guard.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/policies/request-limits.policy.spec.ts` | 13 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/services/fail-closed-runner.service.spec.ts` | 11 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/services/rate-limiter.service.spec.ts` | 8 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `tests/api/plt01-007-limits.security.spec.ts` | 2 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `tests/infra/waf-rules.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/common/src/constants/sensitive-fields.constant.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/common/src/errors/base.exception.spec.ts` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/common/src/services/log-masker.service.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/errors/internal-error.exception.spec.ts` | 2 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/filters/standard-error.filter.spec.ts` | 14 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/services/response-mapper.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/observability/src/services/masked-logger.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/security/src/interceptors/no-store.interceptor.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `scripts/security-gates/scan-test-logs.spec.ts` | 12 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `tests/api/plt01-011-sensitive-values.security.spec.ts` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `libs/observability/src/services/security-event-emitter.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/api/plt01-013-alerting.security.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/docs/incident-plan.md.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/docs/incident-walkthrough.md.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/alarms.tf.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/alert-channels.tf.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/log-store.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `config/database.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `config/env.spec.ts` | 17 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `config/security.spec.ts` | 35 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `libs/core/src/errors/config-invalid.exception.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `libs/core/src/services/secure-bootstrap.service.spec.ts` | 14 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `libs/core/src/services/startup-check.service.spec.ts` | 23 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `scripts/security-gates/check-environment.spec.ts` | 17 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `tests/api/plt01-014-secure-start.security.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `tests/infra/dockerfile-base.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `tests/infra/edge-tls.tf.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `tests/infra/encryption.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-014 | `tests/infra/task-roles.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `scripts/security-gates/dependency-audit.spec.ts` | 14 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `scripts/security-gates/sbom.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `scripts/security-gates/verify-branch-rules.spec.ts` | 9 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `scripts/security-gates/verify-lock-hashes.spec.ts` | 16 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/api/plt01-015-pipeline-gates.security.spec.ts` | 13 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/infra/accepted-findings.json.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/infra/dockerignore.spec.ts` | 23 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/infra/gitleaks.toml.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/infra/jenkinsfile.spec.ts` | 9 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-015 | `tests/infra/npmrc.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `config/outside-addresses.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/errors/outside-call-failed.exception.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/policies/address-allow-list.policy.spec.ts` | 22 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/policies/retry.policy.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/services/circuit-breaker.service.spec.ts` | 10 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/services/concurrency-cap.service.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `libs/messaging/src/services/outside-call-client.service.spec.ts` | 15 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `tests/api/plt01-016-outside-calls.security.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S02 | US-PLT01-016 | `tests/infra/outside-call-rules.yml.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | scaffold | `src/app.controller.spec.ts` | 1 | `source-code/backend`, `npm test` |
| S01, S02 | all | **Total of vitest** (59 files) plus the e2e test of the scaffold (`npm run test:e2e`, 1 test) | **502** (+1 e2e) | `source-code/backend` |

Count that must stay green after this sprint: 502 of S01 and S02, plus the 18 new security tests of S03 (TC-PLT01-001-S01 to S05, 005-S01 to S03, 006-S01 and S02, 008-S01 and S02, 010-S01 to S04, 012-S01 and S02), plus the unit and spec tests of the cards; 43 `S` tests after S03.

## 7. Test results folders

`docs/releases/R2/sprints/S03/test-results/` with `jest/` (the Vitest unit and API results of the back end; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests and the security gate notes) and `regression/` (baseline and closing). There is no front end in this sprint, so no `e2e/` and no UX fidelity task. S03 does not close R2, so the release gate is in S04.

## 8. Tasks

See `TASKS.md` in this folder: 75 tasks (Task 0 baseline, 6 test-placeholder tasks, 67 card tasks, closing regression).
