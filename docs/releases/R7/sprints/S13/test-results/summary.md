# Test results, Sprint S13 (release R7), closed 28 Dec 2026

S13 builds the back end of the learning stages of EPIC-CUS-03. Three stories, 27 cards in 29 tasks (Task 0 baseline, 27 card tasks, Task 28 close): US-CUS03-002 the stage state, the next step and the unlock order (10 cards), US-CUS03-004 a skipped tip stays "not seen" and a stage is done only when every tip is seen (8 cards), US-CUS03-005 the vehicle models with general tips for a model not covered, API-PRG-05 (9 cards). S13 is the first sprint of release R7; S14 closes R7 with the release gate.

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`. The gate note of every task is in `security/taskN-security-gate.md`, the red and green runs in `jest/`.

## Closing figures

| Check | Baseline (before S13) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 378 files passed and 3 files without a test (the copied pseudo-code of three test cards), 2814 tests | 407 files, 3079 tests passed, 0 skipped, 0 failed (29 new passing files, 265 new tests; the 3 empty files now hold tests); run twice with the same result and the same names | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 77 files, 852 tests | 77 files, 852 tests passed, 0 skipped, 0 failed (S13 has no front-end task) | pass |
| `npm run lint:structure` (back end) | pass (after the skeleton files of the two repository folders) | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, a browser | not run | not run | see "Not done" |

By-name comparison (`regression/2026-12-28_closing/compare-with-baseline.txt`): all 2814 backend and all 852 front-end baseline names are present and pass; none is missing; none is skipped. No new npm package.

## New tests by story

| Story | Cards | Test cases (all ids found whole by name) |
|---|---|---|
| US-CUS03-002 stage state, next step, unlock order | 10 cards: two refusals, the stage table, the stage model, the stage repository and its migration, the unlock policy, the next-step picker, the stage progress service, the stage API spec | J01..J12, P01..P12, S01..S04 |
| US-CUS03-004 skipped tip, stage done only when all seen | 8 cards: the tip table, the tip model, the tip repository and its migration, the tip step policy, the limits, the lesson progress service, the progress rules API spec | J01..J10, P01..P10, S01..S04 |
| US-CUS03-005 vehicle models, general tips | 9 cards: the not-covered signal, the model source port and its stand-in, the catalogue, the query and response shapes, the transformer, the controller, the vehicle model API spec | J01..J06, P01..P06, S01..S03, C05 |
| Total | 27 cards | 57 non-security cases (28 J, 28 P, 1 C) and 11 S = 68 ids, all found whole by name, plus the unit tests of the 27 cards (265 new tests in all) |

The P cases are HTTP cases over the routes that exist: API-PRG-02 and API-PRG-04 for stories 002 and 004 (the stage and lesson routes API-PRG-03 and API-PRG-06 are Sprint 14), API-PRG-05 for story 005. See `DECISIONS-LOG.md` rows 25 to 27.

## Security (`S`) tests

11 new `S` cases, all pass (`security/s-tests.log`): 002 S01..S04, 004 S01..S04, 005 S01..S03. In plain words: a locked stage is refused on a direct call (403, standard body, audit entry), the stage state carries no personal field and is not stored by browsers, a failed setting or programme lookup refuses and never shows a stage as open, an idle session ends and the next call is refused (401); a wrong state or tip number is refused 422 naming the field, a save sent twice has no second effect, a seen tip cannot go back to skipped (409), the save is limited per minute (429 with the standard body); a model id that is not in the tenant's list is refused 422, only the model leaves or is logged, and a page size, search or field that is not allowed is refused 422. Project total: 162 earlier + 11 = 173 `S` tests, all passing.

## Ports and stand-ins used (no real part)

- Back end ports with in-memory stand-ins: `VehicleModelSourcePort` (`InMemoryVehicleModelSource`, new in S13), and the ports of earlier sprints that S13 reuses (`ProgrammeSourcePort`, `ProgrammeSettingsPort`, `LessonReaderPort`). The stage-state and tip-state repositories have a database version tested through a recording runner and an in-memory version used by the tests; the two migrations are tested by recording the statements, not run on a database. `kindOfPart` (which part is a later-phase module) is an optional function given to `StageProgressService` until the content epic supplies it.
- Real platform classes used in the HTTP tests: RouteGuard, RateLimitGuard, RateLimiter, PermissionResolver, StrictValidationPipe, StandardErrorFilter, SecurityHeadersInterceptor, TenantContextInterceptor, IdempotencyInterceptor, TransactionHelper, StatusTransitionPolicy, FailClosedRunner, ResponseMapper, LogMasker, AuditWriter (in the unlock policy spec).

## Failures seen

- Task 27: the first run of `vehicle-model.api.spec.ts` failed once in its own S02 test, because the scan for "c1" matched random characters of a request id inside a header. The test was made exact and run five times in a row without a failure; the log of the failed run is kept as `jest/task27-vehicle-model-api-FAILED-run.log` (ignored by git as all `.log` files are).
- Tasks 16 and 25: the whole-suite part of the gate first read the three (then two) test files without a suite as failures; the helper now accepts exactly that case and nothing else. The first gate run of Task 16 was also made while the red test of Task 17 sat in the folder; the gate was rerun with that file moved away.
- No older test failed in the two closing runs of the whole back end (3079 of 3079 both times); no flaky older test was seen in S13.

## Not done

- Semgrep (decision L-38; hand check of every card's files done), a real database (the migrations and the two database repositories are tested by recording), a browser, Docker, terraform, Jenkins, `next build`, the Nest module that wires the new controller and services into the running app, a real vehicle model source (EPIC-CNT-03) and the route that saves a picked model.
- Later: the lesson and stage routes API-PRG-03 and API-PRG-06 (Sprint 14), the home and tip screens (R8). Open owner items are in `DECISIONS-LOG.md`: the permission name `customer.vehicle-model.read` and the answer shape of API-PRG-05, the source of the later-module kind of a part, the 409 for a seen tip sent again as skipped (late retries), the cursor and model id forms, and the P cases over API-PRG-02 and API-PRG-04.
