# PRD · Sprint S02 · Release R1

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S02 is the second and last sprint of release R1 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 0). It builds three more platform security classes and files that every later story reuses: secure start-up settings, encryption and least rights (US-PLT01-014), the outside-call allow list with time-outs, retries, breaker and cap (US-PLT01-016), and the build pipeline gates (US-PLT01-015, moved into the foundation by the owner so that every later sprint is gated). The three stories are leaves of the dependency graph: no card of one calls a class of another, and none needs a class of S01. Because S02 closes R1, it also carries the **release gate** task.

| Item | Value |
|---|---|
| Release | R1 (S01, S02) |
| Epic | EPIC-PLT-01 Security baseline |
| Stories | US-PLT01-014, US-PLT01-016, US-PLT01-015 |
| Cards | 29 (014: 11, 016: 8, 015: 10) |
| New test cases | 16 (all security `S` tests: 6 + 3 + 7) |
| Tests carried forward | 170 of S01 (9 of them `S` tests) |
| Front end | none; back end, infrastructure, pipeline and document files only |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-PLT01-014 · Platform starts only with valid secure settings and runs with encryption and least rights

User story: as a platform administrator, I want the platform to start only with valid secure settings, encrypted storage and least rights, so that a wrong or missing setting never opens a gap.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-014-01 | AC-SEC-PLT-06 | Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. | TC-PLT01-014-S01 | 014-BE-03, 014-BE-05, 014-IN-01 |
| AC-US-PLT01-014-02 | AC-SEC-PLT-07 | Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on and keys are held in a key service. | TC-PLT01-014-S02 | 014-IN-02 |
| AC-US-PLT01-014-03 | AC-SEC-PLT-29 | Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. | TC-PLT01-014-S03 | 014-BE-04, 014-BE-05, 014-IN-05 |
| AC-US-PLT01-014-04 | AC-SEC-PLT-31 | Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. | TC-PLT01-014-S04 | 014-BE-02, 014-IN-05 |
| AC-US-PLT01-014-05 | AC-SEC-PLT-32 | Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). | TC-PLT01-014-S05 | 014-IN-03, 014-IN-04 |
| AC-US-PLT01-014-06 | AC-SEC-PLT-33 | Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed central configuration, never from a number or flag written in the code. | TC-PLT01-014-S06 | 014-BE-01, 014-BE-02, 014-BE-04, 014-BE-06 |

### US-PLT01-016 · Platform calls outside systems only at configured addresses and fails safely when they are slow

User story: as a platform administrator, I want every outside call to go to a configured address with a time-out, retries, a breaker and a cap, so that a user-supplied address or a slow provider can neither be abused nor bring the platform down.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-016-01 | AC-SEC-PLT-60 | Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. | TC-PLT01-016-S01 | 016-BE-02, 016-BE-03, 016-IN-01 |
| AC-US-PLT01-016-02 | AC-SEC-PLT-61 | Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. | TC-PLT01-016-S02 | 016-BE-01, 016-BE-07 |
| AC-US-PLT01-016-03 | AC-SEC-PLT-62 | Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped. | TC-PLT01-016-S03 | 016-BE-01, 016-BE-04, 016-BE-05, 016-BE-06 |

### US-PLT01-015 · The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

User story: as a Delivery lead, I want the build pipeline to stop secrets, vulnerable or unlocked dependencies and unreviewed releases, so that only checked code is released.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-015-01 | AC-SEC-PLT-09 | Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. | TC-PLT01-015-S01 | 015-IN-01, 015-IN-02, 015-IN-03 |
| AC-US-PLT01-015-02 | AC-SEC-PLT-34 | Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. | TC-PLT01-015-S02 | 015-IN-01, 015-IN-04, 015-IN-05 |
| AC-US-PLT01-015-03 | AC-SEC-PLT-35 | Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. | TC-PLT01-015-S03 | 015-IN-06, 015-IN-10 |
| AC-US-PLT01-015-04 | AC-SEC-PLT-36 | Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release. | TC-PLT01-015-S04 | 015-IN-08 |
| AC-US-PLT01-015-05 | AC-SEC-PLT-37 | Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. | TC-PLT01-015-S05 | 015-IN-06, 015-IN-07 |
| AC-US-PLT01-015-06 | AC-SEC-PLT-38 | Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service. | TC-PLT01-015-S06 | 015-IN-09 |
| AC-US-PLT01-015-07 | AC-SEC-PLT-48 | Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline. | TC-PLT01-015-S07 | 015-IN-01, 015-IN-09 |

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (v0.1), slices 14 (US-PLT01-014), 16 (US-PLT01-016), 15 (US-PLT01-015); section 7a (OWASP control table) for the controls. The sub-task documents are `docs/modules/PLT/subtasks/EPIC-PLT-01/SUBTASKS-US-PLT01-01{4,6,5}-v0.1.md`.

Pseudo-code already copied into `source-code/backend` by this `/prd` run (13 TypeScript files; copy log `source-code/docs/pseudo-copy-log.csv`; the script was run with `--only backend/`, as in S01; the empty `.gitkeep` of `backend/config` was removed because the structure check (G5) forbids it next to files):

| Story | Files copied | Not copied by the script (written by the cards from the pseudo-code path) |
|---|---|---|
| US-PLT01-014 | 6 (`config/security.ts`, `env.ts`, `database.ts`; `libs/core`: `startup-check.service.ts`, `secure-bootstrap.service.ts`, `config-invalid.exception.ts`) | `infra/terraform/edge-tls.tf`, `encryption.tf`, `task-roles.tf`; `docker/Dockerfile.base`; `scripts/security-gates/check-environment.cjs` |
| US-PLT01-016 | 7 (`config/outside-addresses.ts`; `libs/messaging`: address-allow-list, retry, circuit-breaker, concurrency-cap, outside-call-client, outside-call-failed) | `infra/semgrep/outside-call-rules.yml` |
| US-PLT01-015 | 0 (all 10 cards are pipeline and script files; the script reports "no pseudo-code file under backend/", which is expected) | `Jenkinsfile`, `.gitleaks.toml`, `.dockerignore`, `.npmrc`, `scripts/security-gates/dependency-audit.cjs`, `accepted-findings.json`, `verify-lock-hashes.cjs`, `sbom.cjs`, `verify-branch-rules.cjs`, `update-schedule.md` |

`check_pseudo.py` printed PASS for all 13 copied files (13 of 13). `check_owasp.py --require` reports problems only for classes of other stories and for infrastructure files that are not copied by this run; none for the 13 copied classes.

## 4. Out of scope

- Every other story of the release plan. In particular the stories that reuse these classes (the rest of PLT-01 in S03 to S05, then CUS-01) and the stories that call them.
- The guards, interceptors and pipe that `SecureBootstrap` lists in its fixed order (`SecurityHeadersInterceptor`, `SessionGuard`, `RouteGuard`, `StrictValidationPipe`, `IdempotencyInterceptor`) belong to later stories (S03 to S05). Only the classes that exist (`RateLimitGuard`, `StandardErrorFilter`) can be registered now.
- Production code and tests: this file only plans them (`/dev` builds).
- Wiring of the classes into the routes of other modules: each later story does it.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of PLT-01 (story number 000) | none exist | none needed |
| Cards of S01 that the S02 cards call | none (the sub-task documents list "none" for all cross-story calls) | nothing to build first; platform security classes from S01 may be reused (for example `StandardErrorFilter`, `BaseException`) where a card needs them |
| Cards inside S02 | 014: BE-04 needs BE-02 (EnvSchema.parse); 016: BE-01 needs BE-02, BE-04, BE-05, BE-06; 015: IN-01 needs IN-04, IN-07, IN-09 | work order of the three sub-task documents puts the needed card first |
| Platform classes to Reuse from PLT-01 or PLT-02 | none: the control table rows of the three stories are `new` | nothing to build first |
| `SecureBootstrap.apply` registers classes of S03 to S05 | not built | no stand-in is invented: {blue}`apply` registers only the classes that exist and takes the rest as a list the app wiring fills, as decided and recorded at `/dev` time{/blue} |
| TBD-Future (real Terraform, Docker, Jenkins, registry and repository settings) | no binaries or server here | the infrastructure, pipeline and script files are checked by tests that read the file, as in S01 |
| No new npm package | rule | if a card truly needs one, stop and report; use a minimal interface and an in-memory fake |

## 6. Tests carried forward

All 170 tests of S01 must stay green (baseline of S02, Task 0; source: `docs/releases/R1/sprints/S01/test-results/summary.md` and its closing run). Nine of them are security (`S`) tests: TC-PLT01-011-S01 to S04, TC-PLT01-013-S01 to S03, TC-PLT01-007-S01 and S02.

| Earlier sprint | Story | Test file | Tests | Where they run |
|---|---|---|---|---|
| S01 | US-PLT01-011 | `libs/common/src/constants/sensitive-fields.constant.spec.ts` | 3 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/common/src/errors/base.exception.spec.ts` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/common/src/services/log-masker.service.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/errors/internal-error.exception.spec.ts` | 2 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/filters/standard-error.filter.spec.ts` | 14 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/core/src/services/response-mapper.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/observability/src/services/masked-logger.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `libs/security/src/interceptors/no-store.interceptor.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `scripts/security-gates/scan-test-logs.spec.ts` | 11 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-011 | `tests/api/plt01-011-sensitive-values.security.spec.ts (TC-PLT01-011-S01 to S04)` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `libs/observability/src/services/security-event-emitter.service.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/log-store.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/alarms.tf.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/infra/alert-channels.tf.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/docs/incident-plan.md.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/docs/incident-walkthrough.md.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-013 | `tests/api/plt01-013-alerting.security.spec.ts (TC-PLT01-013-S01 to S03)` | 3 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/guards/rate-limit.guard.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/policies/request-limits.policy.spec.ts` | 13 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/services/fail-closed-runner.service.spec.ts` | 11 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/infrastructure/src/ports/cache.port.spec.ts` | 6 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/services/rate-limiter.service.spec.ts` | 8 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/infrastructure/src/adapters/redis-cache.adapter.spec.ts` | 8 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/errors/rate-limited.exception.spec.ts` | 5 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `libs/security/src/errors/check-failed.exception.spec.ts` | 4 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `tests/infra/waf-rules.tf.spec.ts` | 7 | `source-code/backend`, `npm test` |
| S01 | US-PLT01-007 | `tests/api/plt01-007-limits.security.spec.ts (TC-PLT01-007-S01, S02)` | 2 | `source-code/backend`, `npm test` |
| S01 | scaffold | `src/app.controller.spec.ts (scaffold)` | 1 | `source-code/backend`, `npm test` |
| S01 | all | **Total of vitest** (28 files) plus the e2e test of the scaffold (`npm run test:e2e`, 1 test) | **170** (+1 e2e) | `source-code/backend` |

Count that must stay green after this sprint: 170 of S01, plus the 16 new security tests of S02 (TC-PLT01-014-S01 to S06, TC-PLT01-016-S01 to S03, TC-PLT01-015-S01 to S07), plus the unit and spec tests of the cards; 25 `S` tests in all for release R1.

## 7. Test results folders

`docs/releases/R1/sprints/S02/test-results/` with `jest/` (the Vitest unit and API results of the back end; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests and the security gate notes) and `regression/` (baseline and closing). The release gate goes to `docs/releases/R1/test-results/regression/<date>_release/`. There is no front end in this sprint, so no `e2e/` and no UX fidelity task.

## 8. Tasks

See `TASKS.md` in this folder: 35 tasks (Task 0 baseline, 3 test-placeholder tasks, 29 card tasks, closing regression, release gate).
