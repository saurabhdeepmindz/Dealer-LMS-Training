# PRD · Sprint S07 · Release R4

**Version 0.1** · 27 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the story, the LLD and the sub-task document. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S07 is the first sprint of release R4 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds one small back-end story of EPIC-CUS-01: the platform saves the customer's chosen language (en or hi) on the profile of the signed-in customer (US-CUS01-006, contract API-AUTH-10), so the next sign-in and the next device open in the same language. The sprint reuses the platform classes of S01 to S05 as built (route guard, idempotency interceptor, strict validation pipe, response mapper, tenant context) and the customer model and repository of S06. The sprint has 5 cards, well under 60, so it is one normal sprint. S08 (the four screens of the epic) closes R4 and is not planned here.

| Item | Value |
|---|---|
| Release | R4 (S07, S08) |
| Epic | EPIC-CUS-01 Welcome, registration, consent and code sign-in |
| Story | US-CUS01-006 |
| Cards | 5 (all back end): BE-01 ProfileController, BE-02 ProfileLanguageDto, BE-03 ProfileLanguageTransformer, BE-04 CustomerProfileService, BE-05 ProfileNotFoundException |
| New test cases | 3 (TC-CUS01-006-J01, TC-CUS01-006-P01, TC-CUS01-006-C10); none is a security `S` test (the story has no security criterion of its own; `sec_none` in the story file) |
| Tests carried forward | 2117 backend tests and 72 front-end tests of S01 to S06 (94 of them `S` tests) |
| Front end | none in this sprint: the screens of the epic are US-CUS01-007 to 010 (S08); the chat is a separate code base and is not built here |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

### US-CUS01-006 · Platform saves the customer's language

| Criterion | Epic criterion | Given / When / Then | Unit test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS01-006-01 | AC-CUS-01-04 | Given a signed-in customer, when the language is changed, then API-AUTH-10 saves it to the profile and the next sign-in returns it. | TC-CUS01-006-J01 | TC-CUS01-006-P01 | BE-01, BE-04 |

Contract check: API-AUTH-10 by TC-CUS01-006-C10 on card ST-CUS01-006-BE-01.

Story rules: the language chosen before sign-in is kept on the device and saved here once the customer signs in; only `en` and `hi` are accepted (422 VALIDATION_FAILED with the field otherwise); a repeat of the same value has no second effect; without a session the call is refused; no profile for the session gives the standard 404 (ProfileNotFoundException). The customer is read from the verified token, never from a body field.

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (v0.1), slice 6. The sub-task document is `docs/modules/CUS/subtasks/EPIC-CUS-01/SUBTASKS-US-CUS01-006-v0.1.md`.

Pseudo-code copied into `source-code/backend` by this `/prd` run (`copy_pseudo.py --target source-code --only backend/`, default flat layout as in S03 to S06; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS01-006 | 5 | none | none |

## 4. Out of scope

- Every other story of the release plan, in particular the customer screens US-CUS01-007 to 010 (S08), which show the language switch.
- The chat: a separate code base.
- Wiring: the Nest module that binds the controller, the real database repository and the permission that a customer session carries; the permission name used by the route is a suggestion (see the DECISIONS-LOG).
- Real outside systems: no real database (the repository is the in-memory fake plus the SQL text already tested in S06), no cache. Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-01 (story number 000) | none exist | none needed |
| Platform classes: RouteGuard, IdempotencyInterceptor, StrictValidationPipe, ResponseMapper, TenantContext, StandardErrorFilter, BaseException | built (S01 to S05) | reused as built |
| Customer (ST-CUS01-003-BE-10) and CustomerRepository with `setLanguage` (ST-CUS01-003-BE-12) | built in S06 | reused; `InMemoryCustomerRepository` for the tests |
| TBD-Future (real database, cache, Semgrep) | no servers here | ports with in-memory fakes |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2117 backend tests of S01 to S06 (276 files) and the 72 front-end tests (7 files) must stay green (baseline of S07, Task 0); 94 of them are `S` tests. Sources: `docs/releases/R3/sprints/S06/test-results/summary.md` (closing run `regression/2026-12-27_closing/`, `test-names.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S05 (R1 to R3) | the platform security classes and the staff and tenant stories | 191 | 1569 (63 `S`) | `source-code/backend`, `npm test` |
| S06 (R3) | US-CUS01-001, 002, 003, 004, 005, 011 | 85 new, 3 extended | 548 (31 `S`) | `source-code/backend`, `npm test` |
| S04 (R2) | US-PLT01-003 (front end part) | 7 | 72 (4 `S`, counted in the 63) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **276 + 7** | **2117 + 72** (+1 e2e) | |

The release plan's "173 test cases carried forward" counts the story-level test case ids of S01 to S06; the figure that must stay green here is the real test count above, compared by name against the baseline run. After S07 the backend shows 2117 plus the new tests of the five cards.

## 7. Test results folders

`docs/releases/R4/sprints/S07/test-results/` with `jest/` (the Vitest unit and API results of the back end), `security/` (the security gate note of every task; the story has no `S` test) and `regression/` (baseline and closing). No screen, so no `e2e/` folder and no UX fidelity task. S07 does not close R4, so there is no release gate here; it is run by S08.

## 8. Tasks

See `TASKS.md` in this folder: 7 tasks (Task 0 baseline, 5 card tasks, closing regression and close).
