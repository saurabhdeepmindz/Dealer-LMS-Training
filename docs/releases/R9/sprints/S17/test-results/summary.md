# Test results, Sprint S17 (release R9), closed 28 Dec 2026

S17 builds the back end of the quiz of EPIC-CUS-06 (Assessment) and is the first sprint of release R9. Five stories, 46 cards in 48 tasks (Task 0 baseline, 46 card tasks, Task 47 close): US-CUS06-001 the quiz introduction (API-ASM-01), US-CUS06-002 the draw and start of an attempt (API-ASM-02), US-CUS06-005 the scoring on the server and the certificate on a pass (API-ASM-05), US-CUS06-006 the result and the lessons to look at again (API-ASM-06), US-CUS06-007 the tenant quiz settings, tries rule and bank rules. All cards are back end; the size was accepted in decision D2 of the release plan. The chat is another code base and is not built here. S18 closes release R9.

Closing regression: `regression/2026-12-28_closing/` (logs of the two full back-end runs, the front-end runs, e2e, lint, audit and tsc; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`.

## Closing figures

| Check | Baseline (before S17) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 433 files, 3317 tests | 479 files, 3638 tests passed, 0 failed; run twice with the same result and the same names (46 new files, 321 new tests) | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end) | 117 files, 1292 tests | 117 files, 1292 tests passed, run twice, same names | pass |
| `npm run lint:structure` (back end and front end) | pass | pass | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end and front end) | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, a real server, a browser | not run | not run | see "Not done" |

By-name comparison: all 3317 back-end and all 1292 front-end baseline names are present and pass; none is missing. No new npm package.

## New tests by story

| Story | Cards | What is tested |
|---|---|---|
| US-CUS06-001 | 5 | the summary: status (not started, in progress, passed), counts, pass mark, tries left, can start; route and shape |
| US-CUS06-002 | 5 | the draw of questions from the published bank, no repeat of seen questions, not enough questions, tries used, one attempt in progress |
| US-CUS06-005 | 12 | scoring on the server, one submit in one transaction, answers saved for the attempt's questions only, skips, bad question or option (422), duplicate and repeat submit, the certificate door |
| US-CUS06-006 | 4 | the stored result, the lessons to look at again, the answer key never sent |
| US-CUS06-007 | 20 | settings reader and defaults, the pass mark on the exact figure, the tries rule, the three tables and their migrations, repositories, ports, module, tenancy and RBAC tests |

The case ids J, P, S and C of the PRD (98 new ids) are carried in the spec headers; many are also in the test titles. The test suites are in `libs/assessment`, `apps/customer-api` and `tests/{api,rbac,tenancy}`.

## Security (`S`) tests

26 new `S` cases (CUS06-001, 002, 005, 006, 007), all pass. The run of every `S` test of the project (`security/s-tests.log`) passes 672 tests in 145 files. Of the 26 ids, 8 appear whole in test titles (001-S01, 002-S01, 002-S03, 005-S01, 005-S08, 006-S03, 006-S06, 007-S02); the other 18 are in the spec headers and are covered by tests whose titles start with the `S` number. Main checks: the answer key never leaves the server (a careless bank with a marker, `tests/api/assessment/answer-key-leak.spec.ts`), a customer reads only own attempts, the tenant tables are in the tenancy probe, the RBAC matrix lists the four routes, the settings reader fails closed.

## Ports and stand-ins used (no real part)

- Question reader: `PublishedQuestionAdapter` over a local source, because the content reader (CNT-02) is not built; it checks rows and strips the right option.
- Stage completion reader, lesson title reader, certificate issuer, picture address door and settings source: ports with in-memory stand-ins (with `seed` and `failNext`). The app root binds the real doors where they exist.
- Real platform parts used: the repositories on the database layer, base exceptions, guards, throttling, the idempotency key. The library does not import core, security or certificates; the repositories and models are not exported from the library door.
- All storage in tests is in memory; no real database or cache.

## Failures seen

- Tasks 2 and 3: code was written before the red run; reverted to the skeleton and the red run done honestly. No other red run was skipped.
- Task 40: a chained command committed with a failing test (a 65-character key gives 422, not 400); the spec was fixed and the commit amended after a green run.
- Closing run 1: the by-name comparison found one baseline name missing (the module test renamed in Task 43); the name was restored, the new test got its own name, and both closing runs were done again on the final code.
- The submit result once leaked the ids of missed questions; fixed by picking explicit fields.

## Not done

- Semgrep (decision L-38; hand check of every task done), a browser or Playwright run (S17 has no screen), a real database, cache, server, Docker, terraform.
- Open owner items are in `DECISIONS-LOG.md`: the route names, the permission `assessment.take`, the rate limits and the answer shapes; the wait between tries is only reported (P-1); `AttemptNotFoundException`, a card of story 003, was built early in Task 31.
