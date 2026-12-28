# Test results, Sprint S14 (release R7), closed 28 Dec 2026

S14 builds the back end of the lesson and of the stage summary of EPIC-CUS-03. Two stories, 26 cards in 28 tasks (Task 0 baseline, 26 card tasks, Task 27 close): US-CUS03-003 the lesson with its tips, pictures, clips and reward link in the customer's language, API-PRG-03 (17 cards), US-CUS03-006 what a finished stage means and the opening of the next stage, API-PRG-06 (9 cards). S14 is the second sprint of release R7 and closes it with the release gate (`regression/2026-12-28_release-gate/`).

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`. The gate note of every task is in `security/taskN-security-gate.md`, the red and green runs in `jest/`.

## Closing figures

| Check | Baseline (before S14) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 407 files passed and 2 files without a test (the copied pseudo-code of two test cards), 3079 tests | 433 files, 3317 tests passed, 0 skipped, 0 failed (26 more passing files: 24 new and the 2 empty ones now filled; 238 new tests); run twice with the same result and the same names | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 77 files, 852 tests | 77 files, 852 tests passed, 0 skipped, 0 failed (S14 has no front-end task) | pass |
| `npm run lint:structure` (back end) | pass (after the `.gitkeep` of the services folder was removed) | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, a browser | not run | not run | see "Not done" |

By-name comparison (`regression/2026-12-28_closing/compare-with-baseline.txt`): all 3079 backend and all 852 front-end baseline names are present and pass; none is missing; none is skipped. No new npm package.

## New tests by story

| Story | Cards | Test cases (all ids found whole in the specs) |
|---|---|---|
| US-CUS03-003 lesson with tips, pictures, clips, language fallback, helmet items, family story | 17 cards: three refusals (lesson not found, file checksum, lesson locked), the lesson source and media address ports and their stand-ins, the tip language picker, the media address resolver, the lesson content reader, the content lesson reader, the lesson open service, the query and response shapes, the transformer, the controller, the lesson API spec | J01..J15, P01..P15, S01..S06, C03 |
| US-CUS03-006 stage summary, next step, opening of the next stage | 9 cards: the stage-not-complete refusal, the quiz result port and its stand-in, the stage summary builder, the stage completion service, the response shape, the transformer, the controller, the stage completion API spec | J01..J10, P01..P10, S01..S05, C06 |
| Total | 26 cards | 52 non-security cases (25 J, 25 P, 2 C) and 11 S = 63 ids, all found whole in the specs, plus the unit tests of the 26 cards (238 new tests in all) |

The P cases are HTTP cases over the two new routes: `GET /api/customer/v1/programme/lessons/{lessonId}` (API-PRG-03) and `GET /api/customer/v1/programme/stages/{stageId}/completion` (API-PRG-06). See `DECISIONS-LOG.md`.

## Security (`S`) tests

11 new `S` cases, all pass (`security/s-tests.log`: the 8 spec files that carry them, 122 tests): 003 S01..S06, 006 S01..S05. In plain words: a lesson of a locked stage is refused 403 with no tip read, a lesson of another tenant is not found and no content is returned, a picture or clip address works only for a short time and a file whose bytes changed is refused, an Education lesson asked for directly while Awareness is not done is refused, no new personal field is kept, no child data or reaction time is written to any log; a stage that is not complete returns no completion and opens no next stage (409), another customer's progress or another tenant's stage returns nothing, the completion and the unlock are saved together or not at all, a completed stage writes an audit entry, and the customer's name is only given where the screen asks and is masked in the log. Project total: 173 earlier + 11 = 184 `S` tests, all passing.

## Ports and stand-ins used (no real part)

- Back end ports with in-memory stand-ins, new in S14: `PublishedLessonSourcePort` (`InMemoryLessonSource`), `MediaAddressPort` (`FakeMediaAddress`), `AssessmentResultPort` (`InMemoryAssessmentResult`); and the ports of earlier sprints that S14 reuses (`ProgrammeSourcePort`, `ProgrammeSettingsPort`, `LessonReaderPort`, `VehicleModelSourcePort`, the stage-state and tip-state repositories).
- Real platform classes used in the HTTP tests: RouteGuard, RateLimitGuard, RateLimiter, PermissionResolver, StrictValidationPipe, StandardErrorFilter, SecurityHeadersInterceptor, TenantContextInterceptor, StatusTransitionPolicy, FailClosedRunner, ResponseMapper, LogMasker, FileStore and ChecksumGuard (in the media address resolver).

## Failures seen

- Task 16: the first gate was NOT OK: the test "a locked stage that is not complete" showed that a stage computed as done with the stage before it incomplete was accepted. The unlock-order check was added to the service and the gate was rerun OK.
- Task 17: the first gate was NOT OK for a type error in the spec (a union type of the tip heading); the spec was fixed with casts and the gate rerun OK.
- Task 24: the first gate was NOT OK: the test "a failing store gives 500" got 403, because the stage progress service turns every read failure into the fail-closed refusal (design of S12). The test now states the fail-closed answer and the choice is logged in the DECISIONS-LOG; the gate was rerun OK.
- The two test cards (Tasks 25 and 26) have their red run against the copied skeleton ("No test suite found"), as in S13.
- No older test failed in the two closing runs of the whole back end (3317 of 3317 both times).

## Not done

- Semgrep (decision L-38; hand check of every card's files done), a real database, a real file store and signing service, a browser, Docker, terraform, Jenkins, `next build`, the Nest module that wires the new controllers and services into the running app, the real published lesson source (EPIC-CNT-01), the real quiz result (the assessment epic) and the call of `StageCompletionService.complete` from the progress save.
- Later: the home and tip screens (R8). Open owner items are in `DECISIONS-LOG.md`: the permission names `customer.lesson.read` and `customer.stage-completion.read`, the answer shapes of API-PRG-03 and API-PRG-06, the 409 for a stage that is not complete (the contract lists none), the rate limits, and the fail-closed 403 for a failing store.
