# TASKS · Sprint S17 · Release R9 (customer epic EPIC-CUS-06: the quiz back end; first sprint of R9)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS06-001, 002, 005, 006 and 007. The five stories are the whole of S17 in the release plan (46 cards, all back end: CUS06-001: 5, CUS06-002: 5, CUS06-005: 12, CUS06-006: 4, CUS06-007: 20; oversize, accepted in decision D2). The cards are in one **build order**: the three small refusals first (not enough questions, tries used, attempt submitted), then the rules of the foundation story (the attempt status and its allowed moves, the settings and their defaults, the settings reader, the pass mark and the tries rules), the three migrations, the three models and the three repositories (each with its database class and in-memory stand-in), the five doors to other epics with their stand-ins (the question bank and its adapter, the stage completion, the lesson titles, the certificate issue), then the services (picker, summary, draw, scoring, lesson revisit, submit, result), the module and its index, the submit DTO, the three transformers, the four routes (one controller file built in four tasks: API-ASM-01, 02, 05, 06), the customer API module, and last the three test cards (the answer key leak test, the permission entries and the tenant entries). This differs from the order column of each sub-task document in several places: the services are built before the route that calls them, the test pack that each document gives to one controller card is written inside the task of the card that owns each behaviour (the J cases in the services, the P cases in the routes, the S cases in the card of the control; see the DECISIONS-LOG), and the three migration cards of the document each list all three tables, so each migration here makes its own table. The J, P, S and C tests are written in the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. S17 is the first sprint of R9, so it has no release gate (S18 closes R9). Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R9/sprints/S17/test-results/` (`jest/` holds the Vitest results of the back-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). S17 has no front-end card; the front-end suite is run whole at the baseline and at the close.

Counts: 48 tasks = Task 0 baseline + 46 card tasks (US-CUS06-001: 5, US-CUS06-002: 5, US-CUS06-005: 12, US-CUS06-006: 4, US-CUS06-007: 20; all back end) + closing regression and close (Task 47).

Rules for every task: write the test first and see it fail (red run saved, an honest red against the skeleton: the test imports the names or calls the methods the skeleton does not have; no code is written before the first red run), build, see it pass (green run saved), then `tsc` (back end), `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S16 are reused (RouteGuard, SessionGuard, RateLimitGuard, IdempotencyInterceptor, StrictValidationPipe, ResponseMapper, StatusTransitionPolicy, TransactionHelper, TenantContext, MaskedLogger, LogMasker, AuditWriter, SecureRandom and the rest named on the cards); the database, the clock, the question bank, the stage completion, the lesson titles, the certificate issue and the tenant settings are ports with in-memory fakes. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S16: 3317 backend tests in 433 files, of which 169 are back-end security `S` tests, and 1292 front-end tests in 117 files, of which 23 are `S` tests (192 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 3317 backend tests, 1 e2e test and 1292 front-end tests
  - Files: none
  - Acceptance: every earlier test is green and the run is saved. If an earlier test is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S17 holds skeleton classes with no test; the back-end `tsc` may show errors only in the copied skeletons until their cards. Housekeeping done by `/prd` so that the structure check passes at the baseline: a `database.ts` and an `index.ts` skeleton was added to the three new repository folders (rule B5).
  - Completed: 2026-12-28 - baseline green: 433 files and 3317 backend tests (one more file, the copied pseudo-code of a test card, is listed as no test suite until Task 44), 1 e2e, 117 files and 1292 front-end tests, structure check passes in both, audit 0, tsc 0 errors in both; equals the S16 closing run by name (3317 and 1292 names identical); saved in test-results/regression/2026-12-28_baseline/

- [x] Task 1: Build NotEnoughQuestionsException in not-enough-questions.exception.ts (write the test first, then the code) (P0)  [ST-CUS06-001-BE-04]
  - Story / criterion: US-CUS06-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS06-001.
  - Files: source-code/backend/libs/assessment/src/errors/not-enough-questions.exception.ts; spec source-code/backend/libs/assessment/src/errors/not-enough-questions.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/not-enough-questions.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - NotEnoughQuestionsException built: a 409 refusal with the standard code NOT_ENOUGH_QUESTIONS, a fixed safe message and the reason kept for the log only (4 tests); red run first in jest/task1-not-enough-questions-exception-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build TriesUsedException in tries-used.exception.ts (write the test first, then the code) (P0)  [ST-CUS06-002-BE-05]
  - Story / criterion: US-CUS06-002 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-002-S04. Unit test: the error body holds the standard code and message and no personal data.
  - Files: source-code/backend/libs/assessment/src/errors/tries-used.exception.ts; spec source-code/backend/libs/assessment/src/errors/tries-used.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/tries-used.exception.ts
  - Acceptance: Every test of this card passes (TC-CUS06-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - TriesUsedException built: a 409 refusal with the standard code TRIES_USED for a new attempt when the tries are used up, a fixed safe message and the reason kept for the log only; TC-CUS06-002-S04 supporting test passes (4 tests); red run first in jest/task2-tries-used-exception-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build AttemptSubmittedException in attempt-submitted.exception.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-12]
  - Story / criterion: US-CUS06-005 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-005-S03. Unit test: the error body holds the standard code and message and no personal data.
  - Files: source-code/backend/libs/assessment/src/errors/attempt-submitted.exception.ts; spec source-code/backend/libs/assessment/src/errors/attempt-submitted.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/errors/attempt-submitted.exception.ts
  - Acceptance: Every test of this card passes (TC-CUS06-005-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AttemptSubmittedException built: a 409 refusal with the standard code ATTEMPT_SUBMITTED for a second submit, a fixed safe message and the reason kept for the log only; TC-CUS06-005-S03 supporting test passes (4 tests); red run first in jest/task3-attempt-submitted-exception-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build AttemptStatus in attempt-status.enum.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-10]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/enums/attempt-status.enum.ts; spec source-code/backend/libs/assessment/src/enums/attempt-status.enum.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/enums/attempt-status.enum.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AttemptStatus built: the fixed list of the five attempt states with an exact-name check (3 tests); red run first in jest/task4-attempt-status-enum-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build AttemptTransitions in attempt-transitions.policy.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-11]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Unit test: each rule at its limit, one below and one above (the four allowed moves and every other move refused). Also TC-CUS06-005-S08 (only In progress to Submitted, and Submitted to Passed or Not passed, are accepted; the case has no card in the document, see the DECISIONS-LOG).
  - Files: source-code/backend/libs/assessment/src/policies/attempt-transitions.policy.ts; spec source-code/backend/libs/assessment/src/policies/attempt-transitions.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/attempt-transitions.policy.ts
  - Security: A04 · AC-SEC-CUS-06-X-03; AC-SEC-CUS-12-06 · An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted to Passed or Not passed, are accepted.; An attempt that is already submitted - when an answer is saved to it : the call is refused and the stored answers are unchanged.
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AttemptTransitions built: the written table of the four allowed attempt moves, read by the platform StatusTransitionPolicy; TC-CUS06-005-S08 passes (every other move of the 25 pairs is refused with the standard 409) (5 tests); red run first in jest/task5-attempt-transitions-policy-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build AssessmentSettings in assessment-settings.interface.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-12]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/interfaces/assessment-settings.interface.ts; spec source-code/backend/libs/assessment/src/interfaces/assessment-settings.interface.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/interfaces/assessment-settings.interface.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AssessmentSettings built: the typed quiz settings with the ranges of every number in one place and the guard isAssessmentSettings (4 tests); red run first in jest/task6-assessment-settings-interface-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build AssessmentConfig in assessment.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-16]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/config/assessment.ts; spec source-code/backend/config/assessment.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/config/assessment.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AssessmentConfig built: the quiz defaults (10 questions, 70 percent, no limit, 7 days) read from four settings, a bad value stops the start-up naming the setting only (3 tests); red run first in jest/task7-assessment-config-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build AssessmentSettingsReader in assessment-settings-reader.service.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-13]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/services/assessment-settings-reader.service.ts; spec source-code/backend/libs/assessment/src/services/assessment-settings-reader.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/assessment-settings-reader.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AssessmentSettingsReader built: reads one tenant's quiz settings through the settings door, fills the empty values from the defaults, refuses a bad value naming the setting, keeps nothing between calls (7 tests); red run first in jest/task8-assessment-settings-reader-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build PassMarkPolicy in pass-mark.policy.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-14]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/policies/pass-mark.policy.ts; spec source-code/backend/libs/assessment/src/policies/pass-mark.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/pass-mark.policy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - PassMarkPolicy built: passed or not passed from the counts and the pass mark copied at the start, decided on the exact figure; the percent as a whole number (7 tests); red run first in jest/task9-pass-mark-policy-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build RetryPolicy in retry.policy.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-15]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/policies/retry.policy.ts; spec source-code/backend/libs/assessment/src/policies/retry.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/retry.policy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - RetryPolicy built: tries left (unlimited with no limit, limit minus used, never below 0), the wait left when set, and TriesUsedException when the limit is reached (7 tests); red run first in jest/task10-retry-policy-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build CreateQuizAttemptMigration in YYYYMMDDHHmm_create_quiz_attempt.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-01]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: TC-CUS06-007-S02 (the tenant column and the row-level policy of the three tables). Migration test on an empty database: up makes the table with tenant_id and the policy; down removes them. The J and P cases of this card in the document (TC-CUS06-007-J01 to J07, P01 to P07) are written in the tasks of the cards that own the behaviour: J01 to J06 in Task 28 (QuizDrawService), J07 in Task 27 (AttemptSummaryService), P01 to P06 in Task 40 (startAttempt) and P07 in Task 39 (getSummary); see the DECISIONS-LOG.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts; spec source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt.ts
  - Security: A01 · AC-SEC-CUS-06-X-01 · Also proved here, built in another card: AC-SEC-CUS-06-X-01 Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list. (built in ST-CUS06-001-BE-01, Reuse RouteGuard and RequirePermission (LLD-EPIC-PLT-01))
  - Acceptance: Every test of this card passes (TC-CUS06-007-J01, TC-CUS06-007-J02, TC-CUS06-007-J03, TC-CUS06-007-J04, TC-CUS06-007-J05, TC-CUS06-007-J06, TC-CUS06-007-J07, TC-CUS06-007-P01, TC-CUS06-007-P02, TC-CUS06-007-P03, TC-CUS06-007-P04, TC-CUS06-007-P05, TC-CUS06-007-P06, TC-CUS06-007-P07, TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 12: Build CreateQuizAnswerMigration in YYYYMMDDHHmm_create_quiz_answer.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-02]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts; spec source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_answer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_answer.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 13: Build CreateQuizAttemptLessonMigration in YYYYMMDDHHmm_create_quiz_attempt_lesson.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-03]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts; spec source-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_quiz_attempt_lesson.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 14: Build QuizAttemptModel in quiz-attempt.model.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-04]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. Unit test: the record keeps its columns and every read is tenant-scoped.
  - Files: source-code/backend/libs/assessment/src/models/quiz-attempt.model.ts; spec source-code/backend/libs/assessment/src/models/quiz-attempt.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt.model.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 15: Build QuizAnswerModel in quiz-answer.model.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-05]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. Unit test: the record keeps its columns and every read is tenant-scoped.
  - Files: source-code/backend/libs/assessment/src/models/quiz-answer.model.ts; spec source-code/backend/libs/assessment/src/models/quiz-answer.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-answer.model.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 16: Build QuizAttemptLessonModel in quiz-attempt-lesson.model.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-06]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts; spec source-code/backend/libs/assessment/src/models/quiz-attempt-lesson.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/models/quiz-attempt-lesson.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 17: Build QuizAttemptRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-07]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear.
  - Files: source-code/backend/libs/assessment/src/repositories/quiz-attempt/contract.ts; also backend/libs/assessment/src/repositories/quiz-attempt/database.ts, backend/libs/assessment/src/repositories/quiz-attempt/in-memory.fakes.ts and backend/libs/assessment/src/repositories/quiz-attempt/index.ts (rule B5); specs source-code/backend/libs/assessment/src/repositories/quiz-attempt/contract.spec.ts and source-code/backend/libs/assessment/src/repositories/quiz-attempt/database.spec.ts (no real database here: the database class is tested over a recording SQL runner and the stand-in in memory, as in S09 to S14)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt/contract.ts
  - Security: A01, A04 · AC-SEC-CUS-06-X-02; AC-SEC-CUS-06-X-05; AC-SEC-CUS-13-02 · Every read and write of attempts and answers - when it runs : it is limited to the signed-in customer's own tenant and own records.; The stored score and result - when a request tries to change them after submit : no route allows it; only the platform's scoring writes them.; A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored.
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). The security test TC-CUS06-007-S02 of AC-SEC-CUS-06-X-02 passes, and `@owasp A01 AC-SEC-CUS-06-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 18: Build QuizAnswerRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-08]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/repositories/quiz-answer/contract.ts; also backend/libs/assessment/src/repositories/quiz-answer/database.ts, backend/libs/assessment/src/repositories/quiz-answer/in-memory.fakes.ts and backend/libs/assessment/src/repositories/quiz-answer/index.ts (rule B5); specs source-code/backend/libs/assessment/src/repositories/quiz-answer/contract.spec.ts and source-code/backend/libs/assessment/src/repositories/quiz-answer/database.spec.ts (no real database here: the database class is tested over a recording SQL runner and the stand-in in memory, as in S09 to S14)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-answer/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 19: Build QuizAttemptLessonRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-09]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts; also backend/libs/assessment/src/repositories/quiz-attempt-lesson/database.ts, backend/libs/assessment/src/repositories/quiz-attempt-lesson/in-memory.fakes.ts and backend/libs/assessment/src/repositories/quiz-attempt-lesson/index.ts (rule B5); specs source-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.spec.ts and source-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/database.spec.ts (no real database here: the database class is tested over a recording SQL runner and the stand-in in memory, as in S09 to S14)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/repositories/quiz-attempt-lesson/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 20: Build QuestionReaderPort in question-reader.port.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-06]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/ports/question-reader.port.ts; spec source-code/backend/libs/assessment/src/ports/question-reader.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/question-reader.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 21: Build StageCompletionReaderPort in stage-completion-reader.port.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-08]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/ports/stage-completion-reader.port.ts; spec source-code/backend/libs/assessment/src/ports/stage-completion-reader.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/stage-completion-reader.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 22: Build LessonTitleReaderPort in lesson-title-reader.port.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-09]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/ports/lesson-title-reader.port.ts; spec source-code/backend/libs/assessment/src/ports/lesson-title-reader.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/lesson-title-reader.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 23: Build CertificateIssuerPort in certificate-issuer.port.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-10]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/ports/certificate-issuer.port.ts; spec source-code/backend/libs/assessment/src/ports/certificate-issuer.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/certificate-issuer.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 24: Build AssessmentPortStandIns in assessment-ports.fakes.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-11]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/ports/assessment-ports.fakes.ts; spec source-code/backend/libs/assessment/src/ports/assessment-ports.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/assessment-ports.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 25: Build PublishedQuestionAdapter in published-question.adapter.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-07]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/adapters/published-question.adapter.ts; spec source-code/backend/libs/assessment/src/adapters/published-question.adapter.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/adapters/published-question.adapter.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 26: Build QuestionPicker in question-picker.service.ts (write the test first, then the code) (P0)  [ST-CUS06-002-BE-03]
  - Story / criterion: US-CUS06-002 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-002-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assessment/src/services/question-picker.service.ts; spec source-code/backend/libs/assessment/src/services/question-picker.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/question-picker.service.ts
  - Acceptance: Every test of this card passes (TC-CUS06-002-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 27: Build AttemptSummaryService in attempt-summary.service.ts (write the test first, then the code) (P0)  [ST-CUS06-001-BE-03]
  - Story / criterion: US-CUS06-001 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. Also TC-CUS06-007-J07 (a limit of tries reached: no tries left).
  - Files: source-code/backend/libs/assessment/src/services/attempt-summary.service.ts; spec source-code/backend/libs/assessment/src/services/attempt-summary.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt-summary.service.ts
  - Acceptance: Every test of this card passes (TC-CUS06-001-J01, TC-CUS06-001-J02, TC-CUS06-001-J03, TC-CUS06-001-J04, TC-CUS06-001-J05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 28: Build QuizDrawService in quiz-draw.service.ts (write the test first, then the code) (P0)  [ST-CUS06-002-BE-02]
  - Story / criterion: US-CUS06-002 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. Also TC-CUS06-007-J01, TC-CUS06-007-J02, TC-CUS06-007-J03, TC-CUS06-007-J04, TC-CUS06-007-J05, TC-CUS06-007-J06 (the tenant setting cases of the foundation story, written over the real draw).
  - Files: source-code/backend/libs/assessment/src/services/quiz-draw.service.ts; spec source-code/backend/libs/assessment/src/services/quiz-draw.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/quiz-draw.service.ts
  - Security: A04 · AC-SEC-CUS-15-01 · The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created.
  - Acceptance: Every test of this card passes (TC-CUS06-002-J01, TC-CUS06-002-J02, TC-CUS06-002-J03, TC-CUS06-002-J04, TC-CUS06-002-J05, TC-CUS06-002-S01, TC-CUS06-002-S04). The security test TC-CUS06-002-S04 of AC-SEC-CUS-15-01 passes, and `@owasp A04 AC-SEC-CUS-15-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 29: Build ScoringService in scoring.service.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-04]
  - Story / criterion: US-CUS06-005 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-005-S09, TC-CUS06-005-S10. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assessment/src/services/scoring.service.ts; spec source-code/backend/libs/assessment/src/services/scoring.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/scoring.service.ts
  - Security: A04 · AC-SEC-CUS-14-04 · The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server.
  - Acceptance: Every test of this card passes (TC-CUS06-005-S09, TC-CUS06-005-S10). The security test TC-CUS06-005-S10 of AC-SEC-CUS-14-04 passes, and `@owasp A04 AC-SEC-CUS-14-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 30: Build LessonRevisitBuilder in lesson-revisit-builder.service.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-05]
  - Story / criterion: US-CUS06-005 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-005.
  - Files: source-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.ts; spec source-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/lesson-revisit-builder.service.ts
  - Security: A01 · AC-SEC-CUS-15-03 · The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions.
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 31: Build SubmitAttemptService in submit-attempt.service.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-03]
  - Story / criterion: US-CUS06-005 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. Also TC-CUS06-005-S02 (two submits at the same moment without a key give one scoring; the case has no card in the document, see the DECISIONS-LOG).
  - Files: source-code/backend/libs/assessment/src/services/submit-attempt.service.ts; spec source-code/backend/libs/assessment/src/services/submit-attempt.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/submit-attempt.service.ts
  - Security: A01, A04, A09 · AC-SEC-CUS-13-03; AC-SEC-CUS-13-05; AC-SEC-CUS-13-06; AC-SEC-CUS-13-07 · A submit for an attempt of another customer - when it is sent : it is refused and the attempt is not changed.; An attempt already Submitted - when a submit with another Idempotency-Key arrives : it is refused with the conflict error and the stored result is unchanged.; A submit - when it is scored : the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept.; A submit - when it is stored : an audit entry with who, what, when and result is written.
  - Acceptance: Every test of this card passes (TC-CUS06-005-J01, TC-CUS06-005-J02, TC-CUS06-005-J03, TC-CUS06-005-J04, TC-CUS06-005-J05, TC-CUS06-005-J06, TC-CUS06-005-J07, TC-CUS06-005-J08, TC-CUS06-005-S03, TC-CUS06-005-S05, TC-CUS06-005-S06, TC-CUS06-005-S07). The security test TC-CUS06-005-S03 of AC-SEC-CUS-13-03 passes, and `@owasp A04 AC-SEC-CUS-13-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S05 of AC-SEC-CUS-13-05 passes, and `@owasp A01 AC-SEC-CUS-13-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S06 of AC-SEC-CUS-13-06 passes, and `@owasp A04 AC-SEC-CUS-13-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-005-S07 of AC-SEC-CUS-13-07 passes, and `@owasp A09 AC-SEC-CUS-13-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 32: Build ResultService in result.service.ts (write the test first, then the code) (P0)  [ST-CUS06-006-BE-03]
  - Story / criterion: US-CUS06-006 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assessment/src/services/result.service.ts; spec source-code/backend/libs/assessment/src/services/result.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/result.service.ts
  - Security: A01 · AC-SEC-CUS-14-01; AC-SEC-CUS-15-02 · A result - when API-ASM-06 is called by a customer other than the owner of the attempt : it is refused and nothing is returned.; A result of another customer's attempt - when it is requested : it is refused and nothing is returned.
  - Acceptance: Every test of this card passes (TC-CUS06-006-J01, TC-CUS06-006-J02, TC-CUS06-006-J03, TC-CUS06-006-J04, TC-CUS06-006-J05, TC-CUS06-006-J06, TC-CUS06-006-J07, TC-CUS06-006-J08, TC-CUS06-006-J09, TC-CUS06-006-S01, TC-CUS06-006-S04). The security test TC-CUS06-006-S01 of AC-SEC-CUS-14-01 passes, and `@owasp A01 AC-SEC-CUS-14-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-006-S04 of AC-SEC-CUS-15-02 passes, and `@owasp A01 AC-SEC-CUS-15-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 33: Extend AssessmentModule in module.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-17]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/module.ts; spec source-code/backend/libs/assessment/src/module.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/module.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 34: Extend AssessmentIndex in index.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-18]
  - Story / criterion: US-CUS06-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-007.
  - Files: source-code/backend/libs/assessment/src/index.ts; spec source-code/backend/libs/assessment/src/index.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/index.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 35: Build SubmitAnswersDto in submit-answers.dto.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-02]
  - Story / criterion: US-CUS06-005 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-005-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused.
  - Files: source-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/dtos/assessment/submit-answers.dto.ts
  - Security: A03 · AC-SEC-CUS-13-04 · A submit that lists a questionId not in the attempt, or an option outside 1 to 3 - when it is sent : it is refused and nothing is scored.
  - Acceptance: Every test of this card passes (TC-CUS06-005-S04). The security test TC-CUS06-005-S04 of AC-SEC-CUS-13-04 passes, and `@owasp A03 AC-SEC-CUS-13-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 36: Build AttemptSummaryTransformer in attempt-summary.transformer.ts (write the test first, then the code) (P0)  [ST-CUS06-001-BE-02]
  - Story / criterion: US-CUS06-001 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-001-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt-summary.transformer.ts
  - Security: A01 · AC-SEC-CUS-11-02 · The introduction data - when it is returned : it holds counts, pass mark and attempt status only, never a question or an answer key.
  - Acceptance: Every test of this card passes (TC-CUS06-001-S02). The security test TC-CUS06-001-S02 of AC-SEC-CUS-11-02 passes, and `@owasp A01 AC-SEC-CUS-11-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 37: Build AttemptTransformer in attempt.transformer.ts (write the test first, then the code) (P0)  [ST-CUS06-002-BE-04]
  - Story / criterion: US-CUS06-002 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-002-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/attempt.transformer.ts
  - Security: A01 · AC-SEC-CUS-12-01 · An attempt - when the questions are returned (API-ASM-02, API-ASM-03) : the response holds the question text, picture and options only, never the correct answer, the reason or a score, before submit.
  - Acceptance: Every test of this card passes (TC-CUS06-002-S03). The security test TC-CUS06-002-S03 of AC-SEC-CUS-12-01 passes, and `@owasp A01 AC-SEC-CUS-12-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 38: Build ResultTransformer in result.transformer.ts (write the test first, then the code) (P0)  [ST-CUS06-006-BE-02]
  - Story / criterion: US-CUS06-006 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-006-S02, TC-CUS06-006-S05. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/transformer/assessment/result.transformer.ts
  - Security: A01 · AC-SEC-CUS-14-02 · The result response - when it is read : it holds counts, pass mark, passed flag and lessons to revisit only, never the answer key.
  - Acceptance: Every test of this card passes (TC-CUS06-006-S02, TC-CUS06-006-S05). The security test TC-CUS06-006-S02 of AC-SEC-CUS-14-02 passes, and `@owasp A01 AC-SEC-CUS-14-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 39: Build AssessmentController (getSummary) in assessment.controller.ts (write the test first, then the code) (P0)  [ST-CUS06-001-BE-01]
  - Story / criterion: US-CUS06-001 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. Also TC-CUS06-007-P07 (a limit of tries reached is told in the summary).
  - Files: source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
  - Security: A01 · AC-SEC-CUS-06-X-01; AC-SEC-CUS-11-01 · Any assessment route - when it is called without the permission of the Customer role : it is refused with the standard error and a security-log entry is written; no route is open unless on the written list.; A request for the summary without a valid session - when API-ASM-01 is called : it is refused with the standard error and no quiz data is returned.
  - Acceptance: Every test of this card passes (TC-CUS06-001-C01, TC-CUS06-001-P01, TC-CUS06-001-P02, TC-CUS06-001-P03, TC-CUS06-001-P04, TC-CUS06-001-P05, TC-CUS06-001-S01). The security test TC-CUS06-001-S01 of AC-SEC-CUS-11-01 passes, and `@owasp A01 AC-SEC-CUS-11-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 40: Extend AssessmentController (startAttempt) in assessment.controller.ts (write the test first, then the code) (P0)  [ST-CUS06-002-BE-01]
  - Story / criterion: US-CUS06-002 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-002-C02, TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. Also TC-CUS06-007-P01, TC-CUS06-007-P02, TC-CUS06-007-P03, TC-CUS06-007-P04, TC-CUS06-007-P05, TC-CUS06-007-P06 (the tenant setting cases of the foundation story, over the real route).
  - Files: source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
  - Security: A04 · AC-SEC-CUS-11-03; AC-SEC-CUS-11-04; AC-SEC-CUS-15-04 · A customer who taps Start the quiz twice quickly - when both calls arrive with the same Idempotency-Key : only one attempt is created.; More start calls than the stated rate - when the limit is passed : they are refused with the standard error.; Repeated retry calls in a short time beyond the stated rate - when the limit is passed : they are refused with the standard error.
  - Acceptance: Every test of this card passes (TC-CUS06-002-C02, TC-CUS06-002-P01, TC-CUS06-002-P02, TC-CUS06-002-P03, TC-CUS06-002-P04, TC-CUS06-002-P05, TC-CUS06-002-S01, TC-CUS06-002-S02, TC-CUS06-002-S05). The security test TC-CUS06-002-S01 of AC-SEC-CUS-11-03 passes, and `@owasp A04 AC-SEC-CUS-11-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-002-S02 of AC-SEC-CUS-11-04 passes, and `@owasp A04 AC-SEC-CUS-11-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-002-S05 of AC-SEC-CUS-15-04 passes, and `@owasp A04 AC-SEC-CUS-15-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 41: Extend AssessmentController (submitAttempt) in assessment.controller.ts (write the test first, then the code) (P0)  [ST-CUS06-005-BE-01]
  - Story / criterion: US-CUS06-005 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-005-C05, TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
  - Security: A04 · AC-SEC-CUS-06-X-03; AC-SEC-CUS-06-X-05; AC-SEC-CUS-13-01; AC-SEC-CUS-13-02 · A submit sent twice (double tap or replay) with the same Idempotency-Key - when the second arrives : the attempt is scored once and the second call returns the stored result.; Also proved here, built in another card: AC-SEC-CUS-13-02 A submit sent twice at the same moment without a key - when both arrive : the attempt row is locked and only one scoring is stored. (built in ST-CUS06-007-BE-07, New); AC-SEC-CUS-06-X-03 An attempt - when the status is changed : only the moves In progress to Submitted, and Submitted
  - Acceptance: Every test of this card passes (TC-CUS06-005-C05, TC-CUS06-005-P01, TC-CUS06-005-P02, TC-CUS06-005-P03, TC-CUS06-005-P04, TC-CUS06-005-P05, TC-CUS06-005-P06, TC-CUS06-005-P07, TC-CUS06-005-P08, TC-CUS06-005-S01). The security test TC-CUS06-005-S01 of AC-SEC-CUS-13-01 passes, and `@owasp A04 AC-SEC-CUS-13-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 42: Extend AssessmentController (getResult) in assessment.controller.ts (write the test first, then the code) (P0)  [ST-CUS06-006-BE-01]
  - Story / criterion: US-CUS06-006 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-006-C06, TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/controllers/assessment/assessment.controller.ts
  - Security: A01, A02, A05 · AC-SEC-CUS-06-X-07; AC-SEC-CUS-14-03; AC-SEC-CUS-15-03 · A result - when it is returned : it tells browsers and proxies not to store it.; Any failure in an assessment call - when the server answers : the body is the standard failure body without stack, query, path or library names.; Also proved here, built in another card: AC-SEC-CUS-15-03 The lessons to look at again - when they are returned : only lesson ids and titles are given, never the right answers of the questions. (built in ST-CUS06-005-BE-05, New)
  - Acceptance: Every test of this card passes (TC-CUS06-006-C06, TC-CUS06-006-P01, TC-CUS06-006-P02, TC-CUS06-006-P03, TC-CUS06-006-P04, TC-CUS06-006-P05, TC-CUS06-006-P06, TC-CUS06-006-P07, TC-CUS06-006-P08, TC-CUS06-006-P09, TC-CUS06-006-S03, TC-CUS06-006-S07). The security test TC-CUS06-006-S03 of AC-SEC-CUS-14-03 passes, and `@owasp A02 AC-SEC-CUS-14-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS06-006-S07 of AC-SEC-CUS-06-X-07 passes, and `@owasp A05 AC-SEC-CUS-06-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 43: Extend CustomerApiModule in module.ts (write the test first, then the code) (P0)  [ST-CUS06-001-BE-05]
  - Story / criterion: US-CUS06-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS06-001.
  - Files: source-code/backend/apps/customer-api/src/module.ts; spec source-code/backend/apps/customer-api/src/module.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/apps/customer-api/src/module.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 44: Build AnswerKeyLeakTest in answer-key-leak.spec.ts (write the test first, then the code) (P0)  [ST-CUS06-006-BE-04]
  - Story / criterion: US-CUS06-006 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-006-S06. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/api/assessment/answer-key-leak.spec.ts; spec source-code/backend/tests/api/assessment/answer-key-leak.spec.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/api/assessment/answer-key-leak.spec.ts
  - Security: A02 · AC-SEC-CUS-06-X-04 · The stored answer key of the questions - when any customer-facing response, log line or error is produced : it never contains the correct option.
  - Acceptance: Every test of this card passes (TC-CUS06-006-S06). The security test TC-CUS06-006-S06 of AC-SEC-CUS-06-X-04 passes, and `@owasp A02 AC-SEC-CUS-06-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red (no test suite in the skeleton) then green, gate OK

- [x] Task 45: Build AssessmentRbacEntries in assessment.rbac.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-19]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S01. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/rbac/assessment.rbac.ts; spec source-code/backend/tests/rbac/assessment.rbac.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/rbac/assessment.rbac.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 46: Build AssessmentTenancyEntries in assessment.tenancy.ts (write the test first, then the code) (P0)  [ST-CUS06-007-BE-20]
  - Story / criterion: US-CUS06-007 / see Tests first (criteria of the cases in section 2 of PRD.md)
  - Tests first: Cases TC-CUS06-007-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/tenancy/assessment.tenancy.ts; spec source-code/backend/tests/tenancy/assessment.tenancy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/tenancy/assessment.tenancy.ts
  - Acceptance: Every test of this card passes (TC-CUS06-007-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - red then green, gate OK

- [x] Task 47: Regression and close: re-run the baseline set plus the new tests (the 98 new test cases of the five stories: 26 `S` tests, 34 J, 34 P and 4 C cases, plus the unit tests of the supporting cards) and save to `test-results/regression/<date>_closing/`; compare with the baseline by test name (all 3317 backend and 1292 front-end tests present, none skipped; every new test present); run the full back-end and front-end suites twice and keep the log of any failure; run the `S` tests of all sprints; write `test-results/summary.md` and the sections of `docs/releases/R9/RELEASE.md` for S17 (P0)  [CLOSE]
  - Story / criterion: none (regression)
  - Tests first: none; the new tests are the tests of Tasks 1 to 46
  - Files: none
  - Acceptance: every earlier test still passes (by name) and none is newly skipped; the new tests pass; both suites run twice with the same result; `lint:structure` passes in both repositories; `npm audit --omit=dev` shows 0; `tsc` shows 0 errors in the back end and the front end; the summary is written and `RELEASE.md` is updated. S17 does not close R9, so no release gate runs here.
  - Completed: 2026-12-28 - Closing regression run twice, by-name comparison clean, summary written, R9 RELEASE updated
