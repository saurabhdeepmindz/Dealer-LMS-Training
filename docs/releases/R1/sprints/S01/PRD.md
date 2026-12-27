# PRD · Sprint S01 · Release R1

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S01 is the first sprint of the foundation (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 0). It builds three platform security classes that every later story reuses: the response mapper, log masking and standard error filter (US-PLT01-011), the security events, one log store and incident plan (US-PLT01-013), and the request limits and fail-closed rule (US-PLT01-007). They are the leaves of the dependency graph: no story outside these three is needed first (013 needs a card of 011; 007 needs a card of 013, so the order is 011, 013, 007).

| Item | Value |
|---|---|
| Release | R1 (S01, S02) |
| Epic | EPIC-PLT-01 Security baseline |
| Stories | US-PLT01-011, US-PLT01-013, US-PLT01-007 |
| Cards | 24 (011: 9, 013: 6, 007: 9) |
| New test cases | 9 (all security `S` tests: 4 + 3 + 2) |
| Tests carried forward | 0 (first sprint) |
| Front end | none; back end and infrastructure files only |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-PLT01-011 · Platform keeps sensitive values out of responses and logs and never leaks failure detail

User story: As a customer, I want my name and mobile number masked or left out of responses and logs, so that nothing private leaks through a log, a browser cache or an error.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-011-01 | AC-SEC-PLT-10 | Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. | TC-PLT01-011-S01 | 011-BE-01, 011-BE-02, 011-BE-03, 011-BE-04 |
| AC-US-PLT01-011-02 | AC-SEC-PLT-11 | Given a response that carries sensitive data (sign-in, personal data, documents, tokens), when it is returned, then it tells browsers and proxies not to store it. | TC-PLT01-011-S02 | 011-BE-05 |
| AC-US-PLT01-011-03 | AC-SEC-PLT-30 | Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. | TC-PLT01-011-S03 | 011-BE-06, 011-BE-07, 011-BE-08 |
| AC-US-PLT01-011-04 | AC-SEC-PLT-56 | Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. | TC-PLT01-011-S04 | 011-BE-02, 011-BE-03, 011-IN-01 |

### US-PLT01-013 · Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan

User story: As a Delivery lead, I want one protected log store with retention, alerts to a named owner and a walked-through incident plan, so that a security event is seen and handled.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-013-01 | AC-SEC-PLT-57 | Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. | TC-PLT01-013-S01 | 013-BE-01, 013-IN-02, 013-IN-03 |
| AC-US-PLT01-013-02 | AC-SEC-PLT-58 | Given the logs of every service, when the settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated number of days. | TC-PLT01-013-S02 | 013-IN-01 |
| AC-US-PLT01-013-03 | AC-SEC-PLT-59 | Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. | TC-PLT01-013-S03 | 013-IN-04, 013-IN-05 |

### US-PLT01-007 · Platform limits oversized and too frequent requests and refuses when a security check fails

User story: As a platform administrator, I want size, page and rate limits and a fail-closed rule, so that overload or a broken check never opens a route.

| Criterion | Epic criterion | Given / When / Then | Test | Cards |
|---|---|---|---|---|
| AC-US-PLT01-007-01 | AC-SEC-PLT-22 | Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-PLT01-007-S01 | 007-BE-01, 007-BE-02, 007-BE-03, 007-BE-05, 007-BE-06, 007-BE-07, 007-IN-01 |
| AC-US-PLT01-007-02 | AC-SEC-PLT-24 | Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. | TC-PLT01-007-S02 | 007-BE-04, 007-BE-08 |

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` (v0.1), slices 11 (US-PLT01-011), 13 (US-PLT01-013), 7 (US-PLT01-007); section 7a (OWASP control table) for the controls. The sub-task documents are `docs/modules/PLT/subtasks/EPIC-PLT-01/SUBTASKS-US-PLT01-0{11,13,07}-v0.1.md`.

Pseudo-code already copied into `source-code/backend` by this `/prd` run (17 TypeScript files; copy log `source-code/docs/pseudo-copy-log.csv`):

| Story | Files copied | Not copied by the script (written by the cards from the pseudo-code path) |
|---|---|---|
| US-PLT01-011 | 8 (libs/common, libs/core, libs/observability, libs/security) | `scripts/security-gates/scan-test-logs.cjs` (card ST-PLT01-011-IN-01) |
| US-PLT01-013 | 1 (libs/observability) | `infra/terraform/log-store.tf`, `alarms.tf`, `alert-channels.tf`; `docs/runbook/INCIDENT-PLAN-v0.1.md`, `INCIDENT-WALKTHROUGH-v0.1.md` (documents project) |
| US-PLT01-007 | 8 (libs/infrastructure, libs/security) | `infra/terraform/waf-rules.tf` (card ST-PLT01-007-IN-01) |

## 4. Out of scope

- Every other story of the release plan. In particular the stories that reuse these classes (the rest of PLT-01 in S02 to S05, then CUS-01) and the stories that call them.
- Production code and tests: this file only plans them (`/dev` builds).
- Wiring of the classes into the routes of other modules: each later story does it.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of PLT-01 (story number 000) | none exist | none needed |
| ST-PLT01-011-BE-03 MaskedLogger needed by ST-PLT01-013-BE-01 | same sprint | story 011 first |
| ST-PLT01-013-BE-01 SecurityEventEmitter needed by ST-PLT01-007-BE-04 | same sprint | story 013 before 007 |
| Platform classes to Reuse | none: the control table rows of these stories are `new` | nothing to build first |
| TBD-Future TBD-PLT01-03 (alert contact of story 013) | open | stand-in named in the story: the delivery team operations e-mail until the customer names contacts |
| Infrastructure files (terraform, scan script) | pseudo-code placed by the later step create-ci-cd | {blue}keep the LLD paths until that step confirms them{/blue} |

## 6. Tests carried forward

| Earlier sprint | Story | Test cases | Where they run |
|---|---|---|---|
| none | none | 0 | First sprint: Task 0 records the run of the existing scaffold tests as the baseline |

Count that must stay green after this sprint, for S02: 9 new security test cases (TC-PLT01-011-S01 to S04, TC-PLT01-013-S01 to S03, TC-PLT01-007-S01 and S02).

## 7. Test results folders

`docs/releases/R1/sprints/S01/test-results/` with `jest/` (the Vitest unit and API results of the back end; the project runs Vitest, the folder name is the skill name), `security/` (the `S` tests) and `regression/` (baseline and closing). There is no front end in this sprint, so no `e2e/` and no UX fidelity task.

## 8. Tasks

See `TASKS.md` in this folder: 29 tasks (Task 0 baseline, 3 test-placeholder tasks, 24 card tasks, closing regression).
