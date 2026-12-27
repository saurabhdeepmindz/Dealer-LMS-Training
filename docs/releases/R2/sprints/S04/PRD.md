# PRD · Sprint S04 · Release R2

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S04 is the second and last sprint of release R2 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 0, foundation part 4). It builds the platform security classes for input, output and files that the customer epics reuse: input checks and plain-text handling of hostile strings (US-PLT01-002), text shown as text and the browser protections sent with every response (US-PLT01-003), and file checks, checksums and signature checks (US-PLT01-004). The three stories do not call each other; only card 004-BE-10 (the stored-file migration) uses the tenant policy builder of S03 (`ST-PLT01-001-BE-12`, built and closed). Because S04 closes R2, its last task also runs the release gate.

| Item | Value |
|---|---|
| Release | R2 (S03, S04) |
| Epic | EPIC-PLT-01 Security baseline |
| Stories | US-PLT01-002, US-PLT01-003, US-PLT01-004 |
| Cards | 26 (002: 8, 003: 8, 004: 10) |
| New test cases | 13 (all security `S` tests: 6 + 4 + 3) |
| Tests carried forward | 1007 of S01 to S03 (43 of them `S` tests) |
| Front end | four classes and three files of the shell (`src/proxy.ts`, `OutputEncoder`, two files in `src/lib/security`, `eslint.config.mjs`, `scripts/check-sri.cjs`); no screen |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-PLT01-002 · Platform accepts only well-formed input and treats hostile text as plain text

User story: As a Platform developer, I want every field checked for type, length, format and range and hostile strings kept as plain text, so that bad input is refused and no query, header, log line or command is changed by it.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-002-01 | AC-SEC-PLT-13 | Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | TC-PLT01-002-S01 | 002-BE-01, 002-BE-07 |
| AC-US-PLT01-002-02 | AC-SEC-PLT-14 | Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. | TC-PLT01-002-S02 | 002-BE-05, 002-IN-01 |
| AC-US-PLT01-002-03 | AC-SEC-PLT-17 | Given a sort or filter name that is not on the list, when it is sent, then it is refused. | TC-PLT01-002-S03 | 002-BE-02 |
| AC-US-PLT01-002-04 | AC-SEC-PLT-18 | Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header, when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears. | TC-PLT01-002-S04 | 002-BE-03 |
| AC-US-PLT01-002-05 | AC-SEC-PLT-19 | Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. | TC-PLT01-002-S05 | 002-BE-06, 002-IN-01 |
| AC-US-PLT01-002-06 | AC-SEC-PLT-53 | Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are accepted, with a schema, and no code or object type comes from the input. | TC-PLT01-002-S06 | 002-BE-04 |

### US-PLT01-003 · Platform shows text as text and sends the project's browser protections with every response

User story: As a Platform developer, I want one output encoder, one header set and an origin allow-list, so that text never runs as script and every response carries the same browser protections.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-003-01 | AC-SEC-PLT-15 | Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. | TC-PLT01-003-S01 | 003-FE-01, 003-FE-02 |
| AC-US-PLT01-003-02 | AC-SEC-PLT-27 | Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). | TC-PLT01-003-S02 | 003-FE-03, 003-FE-04, 003-BE-02 |
| AC-US-PLT01-003-03 | AC-SEC-PLT-28 | Given a request from an origin that is not on the allow-list, when it is made, then it is refused. | TC-PLT01-003-S03 | 003-FE-04, 003-BE-01 |
| AC-US-PLT01-003-04 | AC-SEC-PLT-52 | Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. | TC-PLT01-003-S04 | 003-FE-05, 003-FE-06 |

### US-PLT01-004 · Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

User story: As a Platform developer, I want one file checker, one store with a checksum on read and one signature check, so that no unsafe file is kept and no changed file or document is accepted.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-004-01 | AC-SEC-PLT-16 | Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. | TC-PLT01-004-S01 | 004-BE-01, 004-BE-02, 004-BE-03, 004-BE-04, 004-BE-08, 004-BE-09 |
| AC-US-PLT01-004-02 | AC-SEC-PLT-49 | Given a stored file, when it is read, then its checksum is checked and a changed file is refused. | TC-PLT01-004-S02 | 004-BE-04, 004-BE-05, 004-BE-10 |
| AC-US-PLT01-004-03 | AC-SEC-PLT-51 | Given a signed document, when it is changed after signing, then the signature check fails. | TC-PLT01-004-S03 | 004-BE-06, 004-BE-07 |

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (v0.1), slices 2, 3 and 4; section 7a (OWASP control table) for the controls. The sub-task documents are `docs/modules/PLT/subtasks/EPIC-PLT-01/SUBTASKS-US-PLT01-00{2,3,4}-v0.1.md`.

Pseudo-code already copied into `source-code` by this `/prd` run (23 TypeScript files; copy log `source-code/docs/pseudo-copy-log.csv`; `copy_pseudo.py` was run with `--target source-code` and `--only backend/` once per story, and once more with `--only frontend/` for story 003; every dry run said "needs review 0" except one file, below):

| Story | Files copied | Not copied by the script (written by the cards from the pseudo-code path) |
|---|---|---|
| US-PLT01-002 | 7 (back end) | `infra/semgrep/input-rules.yml` (card IN-01) |
| US-PLT01-003 | 2 (back end) + 4 (front end) | `frontend/eslint.config.mjs` (card FE-02, extends the existing file), `frontend/scripts/check-sri.cjs` (card FE-06) |
| US-PLT01-004 | 10 (back end) | none |

`frontend/src/proxy.ts` already existed as a one-line stub (`export {};`). The script refused to overwrite it (REVIEW); the stub holds no code, so the pseudo-code was copied over it by hand (logged in the copy log; decision in the DECISIONS-LOG). `check_pseudo.py` printed PASS for all 23 files. The migration file keeps the name the LLD gives (`YYYYMMDDHHmm_create_stored_file.ts`); the real time stamp is a choice for `/dev`. The structure check passes in both repositories after two housekeeping steps (three `.gitkeep` files removed, rule G5; one F2 entry for the `OutputEncoder` folder listed in `frontend/structure-allowlist.json` until card FE-01 adds its `index.ts`).

## 4. Out of scope

- Every other story of the release plan. In particular US-PLT01-009 and the tenant resolver (PLT02-003), planned in S05, and the customer epics from S06.
- Wiring of the new pipe, interceptors, guard and proxy into the routes of other modules: each later story does it. `SecureBootstrap.apply` (S02) takes the guards and interceptors as optional slots; the app wiring that fills them is outside this sprint.
- Real outside systems: the file store is a port with an in-memory fake (the S3 adapter takes a minimal client interface, no AWS package); no real signing key service (a port with a fake); Semgrep is not run (decision L-38); no browser run for the front end.
- Production code and tests: this file only plans them (`/dev` builds).

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of PLT-01 (story number 000) | none exist | none needed |
| Card of another story that an S04 card calls | `ST-PLT01-001-BE-12` TenantPolicyBuilder (S03): needed by 004-BE-10 | built and closed in S03; reused as built |
| Cards of S01 to S03 that S04 cards may reuse | LogMasker, BaseException, StandardErrorFilter, FailClosedRunner, SecurityConfig, KeyServicePort, AccessDeniedException, TenantContext | reused as built; nothing to build first |
| Platform classes to Reuse from PLT-02 (tenant resolver, planned in S05) | not built | {blue}no stand-in is invented; where a card needs the tenant it reads it through `TenantContext` and a port with an in-memory fake{/blue} |
| Front end test tool | the front end has no test runner and no new npm package may be added | {blue}a `vitest.config.mts` in the front end, run with the vitest of the back end; recorded as a decision in the DECISIONS-LOG for the owner to confirm{/blue} |
| TBD-Future (real object store, key service, Semgrep, browser, Terraform, Docker) | no binaries or servers here | contracts with in-memory fakes; rule and config files checked by tests that read the file |
| No new npm package | rule | if a card truly needs one, stop and report; use a minimal interface and an in-memory fake |

## 6. Tests carried forward

All 1007 tests of S01 to S03 (137 files) must stay green (baseline of S04, Task 0). Sources: `docs/releases/R2/sprints/S03/test-results/summary.md` (closing run `regression/2026-12-27_closing/`), `docs/releases/R1/sprints/S01/test-results/summary.md`, `docs/releases/R1/sprints/S02/test-results/summary.md`. 43 of them are security (`S`) tests: TC-PLT01-011-S01 to S04, 013-S01 to S03, 007-S01 and S02, 014-S01 to S06, 016-S01 to S03, 015-S01 to S07 (25 of R1), and TC-PLT01-001-S01 to S05, 005-S01 to S03, 006-S01 and S02, 008-S01 and S02, 010-S01 to S04, 012-S01 and S02 (18 of S03).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 and S02 (release R1) | US-PLT01-007, 011, 013, 014, 015, 016 and the scaffold | 59 | 502 (25 `S`) | `source-code/backend`, `npm test` (list per file in `docs/releases/R2/sprints/S03/PRD.md`, section 6) |
| S03 (release R2) | US-PLT01-001 access and tenant isolation | 19 | 120 (5 `S`) | `source-code/backend`, `npm test` |
| S03 | US-PLT01-005 status steps, repeat, threat notes | 11 | 69 (3 `S`) | `source-code/backend`, `npm test` |
| S03 | US-PLT01-006 all-or-nothing and outbox | 10 | 56 (2 `S`) | `source-code/backend`, `npm test` |
| S03 | US-PLT01-008 secrets and tokens | 12 | 75 (2 `S`) | `source-code/backend`, `npm test` |
| S03 | US-PLT01-010 sessions | 14 | 110 (4 `S`) | `source-code/backend`, `npm test` |
| S03 | US-PLT01-012 audit trail | 12 | 75 (2 `S`) | `source-code/backend`, `npm test` |
| S03 | route inventory (card 001-BE-16, inside the 001 row above) | n/a | n/a | `tests/api/route-inventory.spec.ts` |
| All | **Total of vitest** plus the e2e test of the scaffold (`npm run test:e2e`, 1 test) | **137** | **1007** (+1 e2e) | `source-code/backend` |

Count that must stay green after this sprint: 1007 of S01 to S03, plus the 13 new security tests of S04 (TC-PLT01-002-S01 to S06, 003-S01 to S04, 004-S01 to S03), plus the unit and spec tests of the cards; 56 `S` tests after S04. The comparison is by test name against a run of the baseline commit, as in S03.

## 7. Test results folders

`docs/releases/R2/sprints/S04/test-results/` with `jest/` (the Vitest unit and API results of the back end and of the front-end specs; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests and the security gate notes) and `regression/` (baseline and closing). The sprint has no screen, so no `e2e/` folder and no UX fidelity task. The release gate of R2 is written by the last task to `docs/releases/R2/test-results/regression/<date>_release/`.

## 8. Tasks

See `TASKS.md` in this folder: 31 tasks (Task 0 baseline, 3 test-placeholder tasks, 26 card tasks, closing regression with the release gate).
