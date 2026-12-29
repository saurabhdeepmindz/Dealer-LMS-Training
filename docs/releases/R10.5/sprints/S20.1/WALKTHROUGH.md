# Sprint S20.1 walkthrough · database foundation and gates

29 Dec 2026. Release R10.5. All 25 tasks are done. **The close waits for the owner's review; tasks 22 to 25 are on branch `sprint/S20.1-close`, not merged.**

[TOC]

## What the sprint delivered

| Area | Delivered |
|---|---|
| Database (DEF-PLT-002, Verified) | ObjectionJS, Knex and pg; 20 migrations; 23 repositories on PostgreSQL with row-level security; guards and jobs that set the tenant. Merged into main. |
| LLDs | Section "3a. Libraries from the HLD" in every LLD; database items in EPIC-PLT-01 |
| Gates (DEF-CUS-034, started) | Lint and type check refuse a new error; stack check; integration suite; secret scan |

## The gates

| Gate | What fails it |
|---|---|
| Back-end lint | an error anywhere in `apps`, `libs`, `config`, `migrations`, `scripts`, `src`, `test`, `tests` (before: only `src` and `test`) |
| Type check, both sides | any type error |
| Front-end lint gate | one more error than the committed count per file and rule; one fewer until the count is lowered; comments cannot hide one |
| Stack check | a new failure, or a fixed one left in the list |
| Integration tests | any failure, or no database |
| Secret scan | a leak, or a scan that cannot run (NOT CHECKED) |

Run all of them with `bash source-code/scripts/check.sh` (Docker running, the root `.env` present).

## What it does not do

- **No app starts yet** (DEF-PLT-001, DEF-PLT-005: S20.2).
- **The pipeline has never run.** Its integration-test step was run by hand on this machine and passed. Its secret-scan step is broken (DEF-PLT-007).
- **The 71 front-end lint errors are not fixed.** The plan gives them to S20.1 to S20.4. The earlier figure of 60 missed 11 that comments were hiding.
- The back-end lint treats one rule as an error (floating promises). Its 155 warnings do not fail the gate.
- The front-end unit tests are not type-checked; including them gives 4,184 errors today.

## Waiting for the owner

1. DEF-PLT-006: the proposal for platform audit entries (`docs/defects/fixes/DEF-PLT-006/PROPOSAL.md`).
2. DEF-PLT-007: the pipeline fix needs a change to a security test case.
3. The 33 entries of `.gitleaksignore`.
4. Review of this close, then the merge of `sprint/S20.1-close`.

## Evidence

- Closing regression: `test-results/regression/2026-12-29_closing/summary.md`
- Gates, red and green runs: `test-results/gates/`
- Security: `test-results/security/gate-tasks22-25.md`
- Retest: `test-results/integration/retest-DEF-PLT-002.log`
