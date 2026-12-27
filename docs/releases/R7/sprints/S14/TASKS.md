# TASKS · Sprint S14 · Release R7 (customer epic EPIC-CUS-03: the lesson with tips, pictures and clips, and the stage completion; second sprint of R7, closes R7)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS03-003 and US-CUS03-006. The two stories are the whole of S14 in the release plan (26 cards, all back end: CUS03-003: 17, CUS03-006: 9). The cards are in one **build order**: the small refusals first (lesson not found, file changed, lesson locked, stage not complete), then the two doors the content epic will fill (the published lesson and the signed file address) and the door of the quiz result, each with its in-memory stand-in, then the content rules and services (tip language, file addresses with the checksum check, lesson content, the real lesson reader for the progress save, the stage summary, the stage completion), then the lesson open service, then the DTOs, the transformers and the two routes API-PRG-03 and API-PRG-06, and last the two API spec cards. This differs from the order column of each sub-task document in several places: the services are built before the route that calls them, and the test pack that each document gives to one card is written inside the task of the card that owns each behaviour. The J, P, S and C tests are written in the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. S14 is the last sprint of R7, so its closing task also runs the release gate of R7 (sections 4 and 5 of `docs/releases/R7/RELEASE.md`; the go / no-go result is written as 'proposed: go, owner decides'). Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R7/sprints/S14/test-results/` (`jest/` holds the Vitest results of the back-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline, closing and release-gate runs). S14 has no front-end card; the front-end suite is run whole at the baseline and at the close.

Counts: 28 tasks = Task 0 baseline + 26 card tasks (US-CUS03-003: 17, US-CUS03-006: 9; all back end) + closing regression, release gate and close (Task 27).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` (back end), `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S13 are reused (RouteGuard, RateLimitGuard, StrictValidationPipe, ResponseMapper, StatusTransitionPolicy, FailClosedRunner, TransactionHelper, TenantContext, MaskedLogger, LogMasker, AuditWriter, ChecksumGuard, FileStore and the rest named on the cards); the database, the clock, the published lessons, the signed file addresses and the quiz result are ports with in-memory fakes. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S13: 3079 backend tests in 407 files, of which 158 are back-end security `S` tests, and 852 front-end tests in 77 files, of which 15 are `S` tests (173 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 3079 backend tests, 1 e2e test and 852 front-end tests
  - Files: none
  - Acceptance: every earlier test is green and the run is saved. If an earlier test is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S14 holds no test, and two of the copied files are named `*.api.spec.ts` (the pseudo-code of the test cards 003-IN-01 and 006-IN-01), so the runner lists them as "No test suite found" until Tasks 25 and 26.
  - Completed: 2026-12-28 - baseline green: 3079 backend tests in 407 files (the two copied pseudo-code files of the test cards hold no test and are listed as no test suite), 1 e2e, 852 front-end tests in 77 files, structure check passes in both (back end after the `.gitkeep` of the services folder was deleted), audit 0, tsc 0 errors in both; equals the S13 closing run; saved in test-results/regression/2026-12-28_baseline.

- [x] Task 1: Build LessonNotFoundException in lesson-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-13]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/errors/lesson-not-found.exception.ts; spec source-code/backend/libs/content/src/errors/lesson-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/lesson-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - LessonNotFoundException built: a 404 with the fixed code and message of every missing item, so a missing lesson, another tenant's lesson and an unpublished lesson look the same, the reason kept for the log only (4 tests); red run first in jest/task1-lesson-not-found-exception-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build FileChecksumException in file-checksum.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-14]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/errors/file-checksum.exception.ts; spec source-code/backend/libs/content/src/errors/file-checksum.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/errors/file-checksum.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - FileChecksumException built: a 409 with the code and message of a changed stored file, the file never named, the reason kept for the log only (3 tests); red run first in jest/task2-file-checksum-exception-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build LessonLockedException in lesson-locked.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-15]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/learning/src/errors/lesson-locked.exception.ts; spec source-code/backend/libs/learning/src/errors/lesson-locked.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/lesson-locked.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - LessonLockedException built: a 403 with the same code and message as every refusal of access and as a locked stage, so a locked lesson looks like a missing one, the reason kept for the log only (4 tests); red run first in jest/task3-lesson-locked-exception-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build StageNotCompleteException in stage-not-complete.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-08]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-006.
  - Files: source-code/backend/libs/learning/src/errors/stage-not-complete.exception.ts; spec source-code/backend/libs/learning/src/errors/stage-not-complete.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-not-complete.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageNotCompleteException built: a 409 with its own code STAGE_NOT_COMPLETE and a fixed message that names no stage, count or customer, the reason kept for the log only (3 tests); red run first in jest/task4-stage-not-complete-exception-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build PublishedLessonSourcePort in lesson-source.port.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-09]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give; the shape check refuses anything else. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/ports/lesson-source.port.ts; spec source-code/backend/libs/content/src/ports/lesson-source.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - PublishedLessonSourcePort built: the door to the published lessons with the shape and the content rules of the lesson checked by isPublishedLessonContent (alternative text of every picture, helmet items, family story scenes, reward link) (9 tests); red run first in jest/task5-lesson-source-port-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build MediaAddressPort in media-address.port.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-11]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give; the shape check refuses anything else. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/ports/media-address.port.ts; spec source-code/backend/libs/content/src/ports/media-address.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - MediaAddressPort built: the door to the signed short-lived address of a file, checked by isSignedAddress (3 tests); red run first in jest/task6-media-address-port-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build InMemoryLessonSource in lesson-source.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-10]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext, answerNext), keeps tenants apart. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/ports/lesson-source.fakes.ts; spec source-code/backend/libs/content/src/ports/lesson-source.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - InMemoryLessonSource built: the stand-in for the published lessons (seed, failNext, answerNext), tenants kept apart, answers are copies (7 tests); red run first in jest/task7-lesson-source-fakes-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build FakeMediaAddress in media-address.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-12]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in gives short-lived addresses, can say a file is not available, and does not serve an address after its time limit; it keeps tenants apart and can be told to fail once. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/ports/media-address.fakes.ts; spec source-code/backend/libs/content/src/ports/media-address.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - FakeMediaAddress built: the stand-in for the signed file address (short life, tenants kept apart, an address not served after its time limit, failNext) (7 tests); red run first in jest/task8-media-address-fakes-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build AssessmentResultPort in assessment-result.port.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-06]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give; the shape check refuses anything else. No case id of its own: it carries US-CUS03-006.
  - Files: source-code/backend/libs/learning/src/ports/assessment-result.port.ts; spec source-code/backend/libs/learning/src/ports/assessment-result.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - AssessmentResultPort built: the door to the quiz result, checked by isAssessmentResult (3 tests); red run first in jest/task9-assessment-result-port-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build InMemoryAssessmentResult in assessment-result.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-07]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext, answerNext), keeps tenants apart. No case id of its own: it carries US-CUS03-006.
  - Files: source-code/backend/libs/learning/src/ports/assessment-result.fakes.ts; spec source-code/backend/libs/learning/src/ports/assessment-result.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/assessment-result.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - InMemoryAssessmentResult built: the stand-in for the quiz result (seed, failNext, answerNext), customers and tenants kept apart (5 tests); red run first in jest/task10-assessment-result-fakes-red.log; gate in test-results/security/task10-security-gate.md

- [ ] Task 11: Build TipLanguagePicker in tip-language-picker.service.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-08]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the text in the customer's language, the tenant default when it is missing, any language that has a text rather than an empty text, and a refusal when no language has one. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/content/src/services/tip-language-picker.service.ts; spec source-code/backend/libs/content/src/services/tip-language-picker.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/tip-language-picker.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 12: Build LessonMediaAddressResolver in lesson-media-address.service.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-07]
  - Story / criterion: US-CUS03-003 / see Tests first (criteria AC-US-CUS03-003-01 to 21 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal; a changed file is refused and an address used after its time limit is not served.
  - Files: source-code/backend/libs/content/src/services/lesson-media-address.service.ts; spec source-code/backend/libs/content/src/services/lesson-media-address.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-media-address.service.ts
  - Security: A08 - AC-SEC-CUS-06-07 - A used-up address is not served; a changed file is refused
  - Acceptance: Every test of this card passes (TC-CUS03-003-S03). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 13: Build LessonContentReader in lesson-content-reader.service.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-06]
  - Story / criterion: US-CUS03-003 / see Tests first (criteria AC-US-CUS03-003-01 to 21 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal; the AI label, the alternative text, the language fallback and the content rules of the lesson (helmet items, family story, reward link).
  - Files: source-code/backend/libs/content/src/services/lesson-content-reader.service.ts; spec source-code/backend/libs/content/src/services/lesson-content-reader.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-content-reader.service.ts
  - Security: A02 - AC-SEC-CUS-03-X-04 - No new personal data field is added; only stage, lesson state, model and language are kept
  - Acceptance: Every test of this card passes (TC-CUS03-003-S05). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 14: Build ContentLessonReader in content-lesson-reader.service.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-16]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: the lesson and its stage of the tenant, none for a lesson of another tenant, a hidden stage or one that is not published; it also passes the contract of LessonReaderPort. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/libs/learning/src/services/content-lesson-reader.service.ts; spec source-code/backend/libs/learning/src/services/content-lesson-reader.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-lesson-reader.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 15: Build StageSummaryBuilder in stage-summary-builder.service.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-05]
  - Story / criterion: US-CUS03-006 / see Tests first (criteria AC-US-CUS03-006-01 to 15 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-006-S05. Unit test beside the class: the three stage states, the next step for each stage, the quiz result for the Assessment stage, and the customer's first name only where asked and masked in the log line.
  - Files: source-code/backend/libs/learning/src/services/stage-summary-builder.service.ts; spec source-code/backend/libs/learning/src/services/stage-summary-builder.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-summary-builder.service.ts
  - Security: A02 - AC-SEC-CUS-08-05 - The customer's name is returned only where the screen needs it and masked in logs
  - Acceptance: Every test of this card passes (TC-CUS03-006-S05). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 16: Build StageCompletionService in stage-completion.service.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-04]
  - Story / criterion: US-CUS03-006 / see Tests first (criteria AC-US-CUS03-006-01 to 15 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal; a rollback test (the unlock write fails and the completion is undone). The service also gets one new method of StageProgressService (the tips seen and the tips in a stage), with its own tests. The P cases are HTTP cases of API-PRG-06 and are written in Task 24.
  - Files: source-code/backend/libs/learning/src/services/stage-completion.service.ts; spec source-code/backend/libs/learning/src/services/stage-completion.service.spec.ts; also source-code/backend/libs/learning/src/services/stage-progress.service.ts (one added method) and its spec
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-completion.service.ts
  - Security: A04, A09 - AC-SEC-CUS-08-01, AC-SEC-CUS-08-03, AC-SEC-CUS-08-04 - A stage not completed returns no completion and opens no next stage; completion and unlock are saved together or not at all; a completed stage writes an audit entry
  - Acceptance: Every test of this card passes (TC-CUS03-006-J01, TC-CUS03-006-J02, TC-CUS03-006-J03, TC-CUS03-006-J04, TC-CUS03-006-J05, TC-CUS03-006-J06, TC-CUS03-006-J07, TC-CUS03-006-J08, TC-CUS03-006-J09, TC-CUS03-006-J10, TC-CUS03-006-S01, TC-CUS03-006-S03, TC-CUS03-006-S04). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 17: Build LessonOpenService in lesson-open.service.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-05]
  - Story / criterion: US-CUS03-003 / see Tests first (criteria AC-US-CUS03-003-01 to 21 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. The P cases are HTTP cases of API-PRG-03 and are written in Task 23.
  - Files: source-code/backend/apps/customer-api/src/services/lesson-open.service.ts; spec source-code/backend/apps/customer-api/src/services/lesson-open.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/services/lesson-open.service.ts
  - Security: A01, A02 - AC-SEC-CUS-06-01, AC-SEC-CUS-06-02, AC-SEC-CUS-07-05, AC-SEC-CUS-03-X-05 - A locked lesson is refused with no tip content; a lesson of another tenant answers not found; no child data or reaction time in any log
  - Acceptance: Every test of this card passes (TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 18: Build LessonQueryDto in lesson-query.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-02]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/lesson-query.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-query.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 19: Build LessonResponseDto in lesson-response.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-03]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds exactly the listed fields (lesson, tips, pictures, tip states, vehicle) and nothing else. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/lesson-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 20: Build LessonTransformer in lesson.transformer.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-04]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own)
  - Tests first: Unit test: only the fields of the contract leave; a field of the input that is not in the contract is left out. No case id of its own: it carries US-CUS03-003.
  - Files: source-code/backend/apps/customer-api/src/transformer/lesson.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/lesson.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/lesson.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 21: Build StageCompletionResponseDto in stage-completion-response.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-02]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the path field stageId is checked; the answer holds exactly the listed fields (counts, the three stage states, next step) and nothing else. No case id of its own: it carries US-CUS03-006.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 22: Build StageCompletionTransformer in stage-completion.transformer.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-03]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own)
  - Tests first: Unit test: only the fields of the contract leave; a field of the input that is not in the contract is left out. No case id of its own: it carries US-CUS03-006.
  - Files: source-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/stage-completion.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 23: Build LessonController in lesson.controller.ts (write the test first, then the code) (P0)  [ST-CUS03-003-BE-01]
  - Story / criterion: US-CUS03-003 / see Tests first (criteria AC-US-CUS03-003-01 to 21 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15, TC-CUS03-003-C03. Route test over HTTP with the real guards, filter, pipe, lesson open service (over the real content reader, stage lock and tip states) and transformer and in-memory stand-ins.
  - Files: source-code/backend/apps/customer-api/src/controllers/programme/lesson.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/programme/lesson.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/lesson.controller.ts
  - Security: A01 - the route needs a signed-in customer with the right; a locked lesson, another tenant's lesson and a bad field are refused with the standard error
  - Acceptance: Every test of this card passes (TC-CUS03-003-P01, TC-CUS03-003-P02, TC-CUS03-003-P03, TC-CUS03-003-P04, TC-CUS03-003-P05, TC-CUS03-003-P06, TC-CUS03-003-P07, TC-CUS03-003-P08, TC-CUS03-003-P09, TC-CUS03-003-P10, TC-CUS03-003-P11, TC-CUS03-003-P12, TC-CUS03-003-P13, TC-CUS03-003-P14, TC-CUS03-003-P15, TC-CUS03-003-C03). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 24: Build StageCompletionController in stage-completion.controller.ts (write the test first, then the code) (P0)  [ST-CUS03-006-BE-01]
  - Story / criterion: US-CUS03-006 / see Tests first (criteria AC-US-CUS03-006-01 to 15 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02, TC-CUS03-006-C06. Route test over HTTP with the real guards, filter, pipe, completion service (over the real stage rules) and transformer and in-memory stand-ins.
  - Files: source-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts
  - Security: A01 - AC-SEC-CUS-08-02 - Another customer's progress or another tenant's stage returns nothing
  - Acceptance: Every test of this card passes (TC-CUS03-006-P01, TC-CUS03-006-P02, TC-CUS03-006-P03, TC-CUS03-006-P04, TC-CUS03-006-P05, TC-CUS03-006-P06, TC-CUS03-006-P07, TC-CUS03-006-P08, TC-CUS03-006-P09, TC-CUS03-006-P10, TC-CUS03-006-S02, TC-CUS03-006-C06). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 25: Build LessonOpenApiSpec in lesson-open.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-003-IN-01]
  - Story / criterion: US-CUS03-003 / supporting (no criterion of its own; the P cases of the story are written in the controller task)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. It walks the happy case of API-PRG-03 and each refusal (no token 401, no right 403, locked 403, other tenant 404, bad input 422) and checks that no mobile number, name or internal id appears in any answer.
  - Files: source-code/backend/tests/api/lesson-open.api.spec.ts (the spec is the file itself; shared helper `tests/api/` world files as needed)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/lesson-open.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 26: Build StageCompletionApiSpec in stage-completion.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-006-IN-01]
  - Story / criterion: US-CUS03-006 / supporting (no criterion of its own; the P cases of the story are written in the controller task)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. It walks the happy case of API-PRG-06 and each refusal (no token 401, no right 403, not complete 409, other tenant 404, bad input 422) and checks that no mobile number, name or internal id appears in any answer.
  - Files: source-code/backend/tests/api/stage-completion.api.spec.ts (the spec is the file itself; shared helper `tests/api/` world files as needed)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-completion.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

## Closing

- [ ] Task 27: Regression, release gate of R7 and close: re-run the baseline set plus the new tests (the 63 new test cases of the two stories: 11 `S` tests, 25 J, 25 P and 2 C cases, plus the unit tests of the 26 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; run the full back-end suite twice and save the log of any failure; run the release gate of R7 (all earlier releases and the sprints of R7) into `test-results/regression/<date>_release-gate/`; write `test-results/summary.md`, sections 4 and 5 of `docs/releases/R7/RELEASE.md` (the go / no-go result is written as 'proposed: go, owner decides') and the module test-results index (P0)  [CLOSE]
  - Story / criterion: US-CUS03-003, 006
  - Tests first: none; the run is the test
  - Files: `docs/releases/R7/sprints/S14/test-results/summary.md`, `docs/releases/R7/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 3079 backend and the 852 front-end tests of S01 to S13) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the two stories show their results (11 `S` tests: 003: 6, 006: 5); the project shows 173 + 11 = 184 `S` tests; the structure allow-list is empty; the full back-end suite is run twice; the release gate of R7 is run and its figures are written into sections 4 and 5 of RELEASE.md with the result 'proposed: go, owner decides'. Pipeline steps are not marked done.
