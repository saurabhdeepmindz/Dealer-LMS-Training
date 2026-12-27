# PRD · Sprint S05 · Release R3

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S05 is the first sprint of release R3 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 0, foundation part 5, the last one). It builds the two stories that close the foundation before the customer epics start in S06: the strength of staff sign-in (US-PLT01-009: lock-out after repeated failures, password policy and history, a reset link that works once, a common-password list, a neutral answer that never says whether an account exists, and a second step for the most privileged roles) and the tenant resolver with the readiness check of a new tenant (US-PLT02-003: the tenant is found from the host name, the tenant code or the key id of a signed call; a tenant that is not open is refused; a new tenant is ready by configuration and content only). The two stories do not call each other. US-PLT02-003 reuses platform classes of S01 to S04 as built.

| Item | Value |
|---|---|
| Release | R3 (S05, S06) |
| Epics | EPIC-PLT-01 Security baseline, EPIC-PLT-02 Platform foundation, rollout and monitoring |
| Stories | US-PLT01-009, US-PLT02-003 |
| Cards | 26 (US-PLT01-009: 14, US-PLT02-003: 12) |
| New test cases | 16 (US-PLT01-009: `S01` to `S05`; US-PLT02-003: `J01` to `J04`, `P01` to `P04`, `C02`, `S01`, `S02`); 7 of them are security `S` tests |
| Tests carried forward | 1330 backend tests and 72 front-end tests of S01 to S04 (56 of them `S` tests) |
| Front end | none; no screen |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-PLT01-009 · Platform locks an account after repeated failures and keeps staff passwords and the second step strong

User story: As a Platform developer, I want one lock-out policy, one password policy, a reset link that works once and a second step for the most privileged roles, so that staff sign-in cannot be guessed, replayed or used to find out which accounts exist.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-009-01 | AC-SEC-PLT-39 | Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. | TC-PLT01-009-S01 | 009-BE-01, 009-BE-02, 009-BE-03, 009-BE-12, 009-BE-13 |
| AC-US-PLT01-009-02 | AC-SEC-PLT-40 | Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. | TC-PLT01-009-S02 | 009-BE-04, 009-BE-06, 009-BE-07, 009-BE-08, 009-BE-13 |
| AC-US-PLT01-009-03 | AC-SEC-PLT-42 | Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. | TC-PLT01-009-S03 | 009-BE-11 |
| AC-US-PLT01-009-04 | AC-SEC-PLT-44 | Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. | TC-PLT01-009-S04 | 009-BE-04, 009-BE-05, 009-BE-14 |
| AC-US-PLT01-009-05 | AC-SEC-PLT-45 | Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). | TC-PLT01-009-S05 | 009-BE-09, 009-BE-10, 009-BE-13 |

### US-PLT02-003 · Platform administrator puts a new tenant into service by configuration and content only

User story: As a Platform administrator, I want a new tenant to be put into service by configuration and content only, resolved from the request, checked for readiness and kept apart from every other tenant from its first request, so that adding a tenant needs no new image, no new service and no code change.

| Criterion | Epic criterion | Given / When / Then | Tests | Cards |
|---|---|---|---|---|
| AC-US-PLT02-003-01 | AC-PLT02-X-07 | Given a later tenant, when it is created, then it shares the platform with separate data (tenant filter and isolation of EPIC-PLT-01) unless the customer decides to pay for its own environment ({blue}to confirm, P-2{/blue}). | TC-PLT02-003-J01, TC-PLT02-003-P01 | 003-BE-01 |
| AC-US-PLT02-003-02 | AC-PLT02-X-09 | Given the platform has no tenant, when a platform administrator creates a tenant and sets its settings, then the tenant is ready by configuration and content only; no new image is built, no new service is started and no code is changed. | TC-PLT02-003-J02, TC-PLT02-003-P02 | 003-BE-01 |
| AC-US-PLT02-003-03 | AC-PLT02-X-10 | Given a new tenant has just been created, when its Tenant Administrator signs in, then the tenant has its own branding, languages and limits, sees none of the data of another tenant, and can load content with the import operations. | TC-PLT02-003-J03, TC-PLT02-003-P03 | 003-BE-01 |
| AC-US-PLT02-003-04 | AC-PLT02-X-11 | Given a new tenant is created by configuration, when the number of running services is compared before and after, then it is the same. | TC-PLT02-003-J04, TC-PLT02-003-P04 | 003-BE-01 |
| AC-US-PLT02-003-05 | AC-SEC-PLT02-X-14 | Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. | TC-PLT02-003-S01 | 003-BE-12 |
| AC-US-PLT02-003-06 | AC-SEC-PLT02-X-15 | Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. | TC-PLT02-003-S02 | 003-BE-11 |

Contract check: TBD-PLT02-02 is checked by TC-PLT02-003-C02 on card 003-BE-01 ({blue}the card keeps the port or the sample text named on it and does not wait for the answer{/blue}).

## 3. Architecture

The design is in the LLDs, not redrawn here: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (v0.1), slice 9, and section 7a (OWASP control table); `docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md` (v0.1), slice 3. The sub-task documents are `docs/modules/PLT/subtasks/EPIC-PLT-01/SUBTASKS-US-PLT01-009-v0.1.md` and `docs/modules/PLT/subtasks/EPIC-PLT-02/SUBTASKS-US-PLT02-003-v0.1.md`.

Pseudo-code already copied into `source-code/backend` by this `/prd` run (25 files; copy log `source-code/docs/pseudo-copy-log.csv`; every dry run said "needs review 0"; `check_pseudo.py` printed PASS for each of the 25 files):

| Story | Files copied by `copy_pseudo.py` | Copied by hand (not a code suffix) | Written by the cards |
|---|---|---|---|
| US-PLT01-009 | 13 (12 under `libs/identity`, 1 migration) | `resources/common-passwords.txt` (card 009-BE-14) | none |
| US-PLT02-003 | 12 (`apps/admin-api`, `apps/control-panel`, `libs/reports`, `libs/security`, `libs/tenants`, `tests/tenancy`) | none | none |

The migration file keeps the name the LLD gives (`YYYYMMDDHHmm_create_staff_sign_in_tables.ts`), as in S03 and S04. The structure check passes after four housekeeping steps (see the DECISIONS-LOG): one `.gitkeep` removed (rule G5), the new library `libs/reports` given its `index.ts`, `module.ts` and a place in the layers of `structure.config.json` (B2, B3), and four B5 entries in `structure-allowlist.json` for the repository folders copied with `contract.ts` only (each card removes its entry).

## 4. Out of scope

- Every other story of the release plan. In particular the customer epics from S06 (CUS-01), the staff sign-in service and screens of the staff epics (STF-01), the tenants epic (TNT-01, TEN-01) and the content import operations (CNT-02).
- Wiring: the sign-in service that calls `LockoutPolicy`, `PasswordPolicy`, `SecondStepCheck` and `NeutralAnswerPolicy`; the reset operation that calls `ResetLinkService`; the tenant interceptor that calls `TenantResolverService.resolveFromHost`; the order of `TenantOpenGuard` in `SecureBootstrap.apply` (open point P-5); the app modules that bind the real repositories and the real tenant record reader. {blue}Where an earlier sprint used a port with an in-memory fake instead of the tenant resolver (the tenant list of `SessionCleanup` and `AuditChainCheck`, S03), the real resolver is not wired in this sprint: neither story says so. It is a follow-up recorded in the DECISIONS-LOG.{/blue}
- Real outside systems: no real database (repositories are tested as SQL text with a recording runner, as in S03), no key service or secret store for the second-step secret, no cache server (the `CachePort` has a fake in the tests), no mail. Semgrep is not run (decision L-38); hand checks are made and noted in each security gate note.
- The tenant status enum and the tenant record reader belong to the tenants epic (open point P-4); this sprint uses the names of the LLD (created, configured, open, suspended, offboarded) through the port.
- Production code and tests: this file only plans them (`/dev` builds).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of PLT-01 and PLT-02 (story number 000) | none exist | none needed |
| Platform classes called by US-PLT01-009 | built in S01 to S03: `PasswordHasher` (008-BE-02), `TokenFactory` (008-BE-03), `SessionEnd` (010-BE-06), `AuditWriter` (012-BE-01), `SecurityConfig` (014-BE-01) | reused as built; nothing to build first |
| Platform classes called by US-PLT02-003 | built in S01 to S04: `AccessDeniedException`, `AuditWriter`, `BaseModel`, `CachePort`, `FailClosedRunner`, `KeyServicePort`, `PublicRouteList`, `SessionEnd`, `TenancyProbe`, `TenantContext`, `TenantContextInterceptor`, `TransactionHelper` | reused as built |
| Tenant record reader of the tenants epic (needed by `TenantResolverService`) | not built | {blue}the card says "use the stand-in port until it exists": the service takes a small port of its own and tests use an in-memory fake{/blue} |
| Library `libs/reports` (cards 003-BE-02 to 003-BE-06) | no folder content before this sprint | given `index.ts`, `module.ts` and a layer at `/prd` time |
| TBD-Future (real database, cache, key service, Semgrep, mail) | no servers here | ports with in-memory fakes; SQL checked as text |
| No new npm package | rule | the second-step code is computed with `node:crypto`; if a card truly needs a package, stop and report |

## 6. Tests carried forward

All 1330 backend tests of S01 to S04 (159 files) and the 72 front-end tests (7 files) must stay green (baseline of S05, Task 0). Sources: `docs/releases/R2/sprints/S04/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` for the by-name comparison), `docs/releases/R2/sprints/S03/test-results/summary.md`, `docs/releases/R1/sprints/S01/test-results/summary.md`, `docs/releases/R1/sprints/S02/test-results/summary.md`. 56 of them are security (`S`) tests: 25 of R1, 18 of S03 and 13 of S04 (the 13 include four in the front end).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 and S02 (release R1) | US-PLT01-007, 011, 013, 014, 015, 016 and the scaffold | 59 | 502 (25 `S`) | `source-code/backend`, `npm test` (list per file in `docs/releases/R2/sprints/S03/PRD.md`, section 6) |
| S03 (release R2) | US-PLT01-001, 005, 006, 008, 010, 012 | 78 | 505 (18 `S`) | `source-code/backend`, `npm test` |
| S04 (release R2) | US-PLT01-002, 003 (back end part), 004 | 22 | 323 (9 `S` in the back end) | `source-code/backend`, `npm test` |
| S04 (release R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`) | `source-code/frontend/tests/unit`, `npm run test:unit` in the back end (vitest) |
| All | **Total** plus the e2e test of the scaffold (`npm run test:e2e`, 1 test) | **159 + 7** | **1330 + 72** (+1 e2e) | |

Count that must stay green after this sprint: 1330 + 72 of S01 to S04, plus the 16 new test cases of S05 (7 of them `S` tests), plus the unit and spec tests of the cards; 63 `S` tests after S05. The comparison is by test name against a run of the baseline commit, as in S03 and S04.

## 7. Test results folders

`docs/releases/R3/sprints/S05/test-results/` with `jest/` (the Vitest unit and API results of the back end; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests and the security gate notes) and `regression/` (baseline and closing). The sprint has no screen, so no `e2e/` folder and no UX fidelity task. R3 closes in S06; its release gate is written there to `docs/releases/R3/test-results/regression/<date>_release/`.

## 8. Tasks

See `TASKS.md` in this folder: 30 tasks (Task 0 baseline, 2 test-placeholder tasks, 26 card tasks, closing regression).
