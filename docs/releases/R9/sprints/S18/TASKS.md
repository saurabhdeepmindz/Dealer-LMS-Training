# TASKS · Sprint S18 · Release R9 (customer epics EPIC-CUS-04 and EPIC-CUS-03; closes R9)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS04-001, US-CUS04-002 and US-CUS03-011: the whole of S18 in the release plan (27 cards: 13, 6, 8). Build order: the back end of the conversation window, then the question lists (they need its question source), then the stage completion screen (it is independent of both). The test pack that each sub-task document gives to one card is written inside the task of the card that owns each behaviour, so no placeholder task is needed (decision D3). Dates: to be set. No code is written by this file.

Results go to `docs/releases/R9/sprints/S18/test-results/`.

Counts: 32 tasks = baseline + 27 card tasks + Coming soon (Task 28) + S31 + closing regression + release gate.

Rules for every task: write the test first and see it fail (red run saved), build, see it pass, then the gate. No new npm package without the owner's yes. Reuse the platform classes named on the cards. The settings and the approved questions are ports with in-memory stand-ins. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (`npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` and `npm run test:ux` for the front end, both structure checks, both `tsc` runs, audit, `next build` and the Storybook build) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; reference counts of the S17.5 closing run: back end 479 files and 3639 tests, 1 e2e, front end 117 files and 1292 tests, 48 browser checks
  - Files: none
  - Acceptance: every earlier test is green. Known and expected until their cards: the copied test skeletons `tests/api/assistant-window.api.spec.ts` and `tests/api/suggested-question.api.spec.ts` show as suites with no test, and the front-end `tsc` reports 4 errors, all in copied S18 skeletons. Anything else stops the sprint.
  - Completed: 2026-12-28 - baseline saved in test-results/regression/2026-12-28_baseline/: back end 3640 tests pass (only the 2 copied S18 skeleton suites have no test), e2e 1, front end 1292 of 1292 (2 ESLint tests timed out at 30 s in the full run and passed alone, rerun-two-timeouts.log), 48 browser checks, both structure checks, audit 0, back-end tsc 0, Storybook build ok. Front-end tsc and `next build` fail only on the 4 copied S18 skeletons.

- [x] Task 1: Build SettingsMissingException (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-12]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/errors/settings-missing.exception.ts; spec source-code/backend/libs/assistant/src/errors/settings-missing.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/settings-missing.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task1/, gate note test-results/security/task1-gate.md (tsc, structure, Semgrep clean).

- [x] Task 2: Build AssistantSettingsPort (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-08]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/ports/assistant-settings.port.ts; spec source-code/backend/libs/assistant/src/ports/assistant-settings.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - contract test green (2 cases) against the stand-in of Task 4; red run in test-results/unit/2026-12-28_task2/; gate test-results/security/task2-gate.md.

- [x] Task 3: Build ApprovedQuestionSourcePort (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-10]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/ports/approved-question-source.port.ts; spec source-code/backend/libs/assistant/src/ports/approved-question-source.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - contract test green (2 cases) against the stand-in of Task 5; red run in test-results/unit/2026-12-28_task3/; gate test-results/security/task3-gate.md.

- [x] Task 4: Build InMemoryAssistantSettings (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-09]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/ports/assistant-settings.fakes.ts; spec source-code/backend/libs/assistant/src/ports/assistant-settings.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task4/, gate note test-results/security/task4-gate.md (tsc, structure, Semgrep clean).

- [x] Task 5: Build InMemoryApprovedQuestions (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-11]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/ports/approved-question-source.fakes.ts; spec source-code/backend/libs/assistant/src/ports/approved-question-source.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/approved-question-source.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 passed; red and green runs in test-results/unit/2026-12-28_task5/, gate note test-results/security/task5-gate.md (tsc, structure, Semgrep clean).

- [x] Task 6: Build AssistantWindowService (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-05]
  - Story / criterion: US-CUS04-001 / AC-US-CUS04-001-01, AC-US-CUS04-001-02, AC-US-CUS04-001-03, AC-US-CUS04-001-04, AC-US-CUS04-001-05, AC-US-CUS04-001-06, AC-US-CUS04-001-08
  - Tests first: Cases TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/assistant-window.service.ts; spec source-code/backend/libs/assistant/src/services/assistant-window.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-window.service.ts
  - Security: A01 · AC-SEC-CUS-10-02 · Another tenant's question or video address is never returned
  - Acceptance: Every test of this card passes (TC-CUS04-001-J01, TC-CUS04-001-J02, TC-CUS04-001-J03, TC-CUS04-001-J04, TC-CUS04-001-J05, TC-CUS04-001-J06, TC-CUS04-001-S02). The security test TC-CUS04-001-S02 of AC-SEC-CUS-10-02 passes, and `@owasp A01 AC-SEC-CUS-10-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 7: Build DefaultCharacter (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-06]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/services/default-character.service.ts; spec source-code/backend/libs/assistant/src/services/default-character.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/default-character.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 8: Build AssistantLimits (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-07]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/libs/assistant/src/interfaces/assistant-limits.interface.ts; spec source-code/backend/libs/assistant/src/interfaces/assistant-limits.interface.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/assistant-limits.interface.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task8/, gate note test-results/security/task8-gate.md (tsc, structure, Semgrep clean).
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task7/, gate note test-results/security/task7-gate.md (tsc, structure, Semgrep clean).
  - Completed: 2026-12-28 - 12 passed; red and green runs in test-results/unit/2026-12-28_task6/, gate note test-results/security/task6-gate.md (tsc, structure, Semgrep clean).

- [x] Task 9: Build AssistantWindowRequestDto (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-02]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-request.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task9/, gate note test-results/security/task9-gate.md (tsc, structure, Semgrep clean).

- [x] Task 10: Build AssistantWindowResponseDto (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-03]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-window-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task10/, gate note test-results/security/task10-gate.md (tsc, structure, Semgrep clean).

- [x] Task 11: Build AssistantWindowTransformer (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-04]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/apps/customer-api/src/transformer/assistant-window.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/assistant-window.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-window.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task11/, gate note test-results/security/task11-gate.md (tsc, structure, Semgrep clean).

- [x] Task 12: Build AssistantWindowController (back end; write the test first, then the code) (P0)  [ST-CUS04-001-BE-01]
  - Story / criterion: US-CUS04-001 / AC-US-CUS04-001-01, AC-US-CUS04-001-02, AC-US-CUS04-001-03, AC-US-CUS04-001-04, AC-US-CUS04-001-05, AC-US-CUS04-001-06, AC-US-CUS04-001-07, AC-US-CUS04-001-09
  - Tests first: Cases TC-CUS04-001-C01, TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-window.controller.ts
  - Security: A01, A05 · AC-SEC-CUS-10-01; AC-SEC-CUS-10-14 · Every assistant operation is refused without a customer session, and the refusal is logged; A failure answers with the standard body, no stack, provider name or path
  - Note: Plan addition (no card names it): wire the controller, its service and the two stand-ins into `libs/assistant` (`module.ts`, `index.ts`) and `CustomerApiModule`; add API-AST-01 to the permission matrix test and the public-route check.
  - Acceptance: Every test of this card passes (TC-CUS04-001-C01, TC-CUS04-001-P01, TC-CUS04-001-P02, TC-CUS04-001-P03, TC-CUS04-001-P04, TC-CUS04-001-P05, TC-CUS04-001-P06, TC-CUS04-001-S01, TC-CUS04-001-S03). The security test TC-CUS04-001-S01 of AC-SEC-CUS-10-01 passes, and `@owasp A01 AC-SEC-CUS-10-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-001-S03 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 13 route cases (C01, P01 to P06, S01, S03) and 4 permission checks green; wired into libs/assistant and CustomerApiModule (module.spec given the new door). S01: the 401 writes no log entry by the platform rule, see the decisions log (open for the owner). Red run first: test-results/api/2026-12-28_task12/; gate test-results/security/task12-gate.md.

- [x] Task 13: Build AssistantWindowApiSpec (back end; write the test first, then the code) (P0)  [ST-CUS04-001-IN-01]
  - Story / criterion: US-CUS04-001 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-001.
  - Files: source-code/backend/tests/api/assistant-window.api.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/assistant-window.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 5 end-to-end cases green. Red run first: test-results/api/2026-12-28_task13/; gate test-results/security/task13-gate.md.

- [x] Task 14: Build SuggestedQuestionService (back end; write the test first, then the code) (P0)  [ST-CUS04-002-BE-05]
  - Story / criterion: US-CUS04-002 / AC-US-CUS04-002-01, AC-US-CUS04-002-02, AC-US-CUS04-002-03
  - Tests first: Cases TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/suggested-question.service.ts; spec source-code/backend/libs/assistant/src/services/suggested-question.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/suggested-question.service.ts
  - Security: A01 · AC-SEC-CUS-10-02 · The question list is read inside the caller's tenant only
  - Acceptance: Every test of this card passes (TC-CUS04-002-J01, TC-CUS04-002-J02, TC-CUS04-002-S01). The security test TC-CUS04-002-S01 of AC-SEC-CUS-10-02 passes, and `@owasp A01 AC-SEC-CUS-10-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 7 passed; red and green runs in test-results/unit/2026-12-28_task14/, gate note test-results/security/task14-gate.md (tsc, structure, Semgrep clean).

- [x] Task 15: Build SuggestedQuestionQueryDto (back end; write the test first, then the code) (P0)  [ST-CUS04-002-BE-02]
  - Story / criterion: US-CUS04-002 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-002.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-query.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 passed; red and green runs in test-results/unit/2026-12-28_task15/, gate note test-results/security/task15-gate.md (tsc, structure, Semgrep clean).

- [x] Task 16: Build SuggestedQuestionResponseDto (back end; write the test first, then the code) (P0)  [ST-CUS04-002-BE-03]
  - Story / criterion: US-CUS04-002 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-002.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/suggested-question-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task16/, gate note test-results/security/task16-gate.md (tsc, structure, Semgrep clean).

- [x] Task 17: Build SuggestedQuestionTransformer (back end; write the test first, then the code) (P0)  [ST-CUS04-002-BE-04]
  - Story / criterion: US-CUS04-002 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-002.
  - Files: source-code/backend/apps/customer-api/src/transformer/suggested-question.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/suggested-question.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/suggested-question.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 passed; red and green runs in test-results/unit/2026-12-28_task17/, gate note test-results/security/task17-gate.md (tsc, structure, Semgrep clean).

- [x] Task 18: Build SuggestedQuestionController (back end; write the test first, then the code) (P0)  [ST-CUS04-002-BE-01]
  - Story / criterion: US-CUS04-002 / AC-US-CUS04-002-01, AC-US-CUS04-002-02, AC-US-CUS04-002-04
  - Tests first: Cases TC-CUS04-002-C02, TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/suggested-question.controller.ts
  - Security: A05 · AC-SEC-CUS-10-14 · A failure answers with the standard body
  - Note: Plan addition: register the controller in `CustomerApiModule` and add API-AST-02 to the permission matrix test.
  - Acceptance: Every test of this card passes (TC-CUS04-002-C02, TC-CUS04-002-P01, TC-CUS04-002-P02, TC-CUS04-002-S02). The security test TC-CUS04-002-S02 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - route cases C02, P01, P02, S02 and the permission matrix green; wired into libs/assistant and CustomerApiModule. Red run first: test-results/api/2026-12-28_task18/; gate test-results/security/task18-gate.md.

- [x] Task 19: Build SuggestedQuestionApiSpec (back end; write the test first, then the code) (P0)  [ST-CUS04-002-IN-01]
  - Story / criterion: US-CUS04-002 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-002.
  - Files: source-code/backend/tests/api/suggested-question.api.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/suggested-question.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 end-to-end cases green; back end 499 files and 3723 tests, 0 failed. Red run first: test-results/api/2026-12-28_task19/; gate test-results/security/task19-gate.md.

- [x] Task 20: Build StageCompleteUxSpec (front end; write the test first, then the code) (P0)  [ST-CUS03-011-IN-01]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/tests/ux/stage-complete.ux.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/stage-complete.ux.spec.ts
  - Note: written and seen to fail **before** the screen code (skill `prd-from-lld`, UX fidelity task). Add the three states of HF-CUS-08 to `tests/ux/hf-screens.ux.ts` here and save the failing run to `test-results/ux/<date>_red/`. `playwright.config.ts` runs only `hf-screens.ux.ts` and `def-*.ux.ts`, so the checks go into the file it runs.
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - the three states of HF-CUS-08 added to tests/ux/hf-screens.ux.ts with their mock answers; red run saved in test-results/ux/2026-12-28_red/. The copied skeleton tests/ux/stage-complete.ux.spec.ts was removed (Playwright never ran it). Green run at Task 29.

- [x] Task 21: Build StageText (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-07]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Unit test: every key exists in English and Hindi. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/resources/{en,hi}/programme-stage.ts .
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-stage.ts
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task21/, gate note test-results/security/task21-gate.md.

- [x] Task 22: Build StageCompletionClient (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-06]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/features/programme/services/stage-completion.service.ts; spec source-code/frontend/tests/unit/cus03/stage-completion.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/stage-completion.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 passed; red and green runs in test-results/unit/2026-12-28_task22/, gate note test-results/security/task22-gate.md.

- [x] Task 23: Build useStageCompletion (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-05]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/features/programme/hooks/useStageCompletion.ts; spec source-code/frontend/tests/unit/cus03/useStageCompletion.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useStageCompletion.ts
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task23/, gate note test-results/security/task23-gate.md.

- [x] Task 24: Build StageCompletePage (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-02]
  - Story / criterion: US-CUS03-011 / AC-US-CUS03-011-01, AC-US-CUS03-011-02, AC-US-CUS03-011-03, AC-US-CUS03-011-04, AC-US-CUS03-011-05, AC-US-CUS03-011-06, AC-US-CUS03-011-07, AC-US-CUS03-011-08, AC-US-CUS03-011-09, AC-US-CUS03-011-10, AC-US-CUS03-011-11, AC-US-CUS03-011-12, AC-US-CUS03-011-13, AC-US-CUS03-011-14
  - Tests first: Cases TC-CUS03-011-C06, TC-CUS03-011-E01, TC-CUS03-011-E02, TC-CUS03-011-E03, TC-CUS03-011-E04, TC-CUS03-011-E05, TC-CUS03-011-E06, TC-CUS03-011-E07, TC-CUS03-011-E08, TC-CUS03-011-E09, TC-CUS03-011-E10, TC-CUS03-011-E11, TC-CUS03-011-E12, TC-CUS03-011-E13, TC-CUS03-011-J01, TC-CUS03-011-J02, TC-CUS03-011-J03, TC-CUS03-011-J04, TC-CUS03-011-J05, TC-CUS03-011-J06, TC-CUS03-011-J07, TC-CUS03-011-J08, TC-CUS03-011-J09, TC-CUS03-011-J10, TC-CUS03-011-J11, TC-CUS03-011-J12, TC-CUS03-011-J13, TC-CUS03-011-S01. Component test (Vitest): each state of the screen with English and Hindi text.
  - Files: source-code/frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx; spec source-code/frontend/tests/unit/cus03/StageCompletePage.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageCompletePage/StageCompletePage.tsx
  - Security: A02 · AC-SEC-CUS-08-05 · The name appears only in the assistant message and is shown as text
  - Note: Screen checks: header `@hf HF-CUS-08-stage-complete.html`; stories `source-code/frontend/stories/` with one story per state (awareness complete, education complete, assessment complete).
  - Acceptance: Every test of this card passes (TC-CUS03-011-C06, TC-CUS03-011-E01, TC-CUS03-011-E02, TC-CUS03-011-E03, TC-CUS03-011-E04, TC-CUS03-011-E05, TC-CUS03-011-E06, TC-CUS03-011-E07, TC-CUS03-011-E08, TC-CUS03-011-E09, TC-CUS03-011-E10, TC-CUS03-011-E11, TC-CUS03-011-E12, TC-CUS03-011-E13, TC-CUS03-011-J01, TC-CUS03-011-J02, TC-CUS03-011-J03, TC-CUS03-011-J04, TC-CUS03-011-J05, TC-CUS03-011-J06, TC-CUS03-011-J07, TC-CUS03-011-J08, TC-CUS03-011-J09, TC-CUS03-011-J10, TC-CUS03-011-J11, TC-CUS03-011-J12, TC-CUS03-011-J13, TC-CUS03-011-S01). The security test TC-CUS03-011-S01 of AC-SEC-CUS-08-05 passes, and `@owasp A02 AC-SEC-CUS-08-05` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 9 passed; red and green runs in test-results/unit/2026-12-28_task24/, gate note test-results/security/task24-gate.md.

- [x] Task 25: Build StageSummaryRow (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-03]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx; spec source-code/frontend/tests/unit/cus03/StageSummaryRow.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/StageSummaryRow/StageSummaryRow.tsx
  - Note: Screen checks: stories of the component, one per state (done, open now, locked), as a file of this task.
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 passed; red and green runs in test-results/unit/2026-12-28_task25/, gate note test-results/security/task25-gate.md.

- [x] Task 26: Build CompletionMark (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-04]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx; spec source-code/frontend/tests/unit/cus03/CompletionMark.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/CompletionMark/CompletionMark.tsx
  - Note: Screen checks: a story of the component as a file of this task.
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 passed; red and green runs in test-results/unit/2026-12-28_task26/, gate note test-results/security/task26-gate.md.

- [x] Task 27: Build StageCompleteRoute (front end; write the test first, then the code) (P0)  [ST-CUS03-011-FE-01]
  - Story / criterion: US-CUS03-011 / supporting (no criterion of its own)
  - Tests first: Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS03-011.
  - Files: source-code/frontend/src/app/(customer)/learn/[stage]/complete/page.tsx .
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/complete/page.tsx
  - Note: Plan note: `/prd` copied no `page.tsx` (decision D2); create it here from the pseudo-code. The HF-CUS-08 entry in `tests/ux/hf-screens.ux.ts` is already there from the UX spec task.
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 1 passed; red and green runs in test-results/unit/2026-12-28_task27/, gate note test-results/security/task27-gate.md.

- [x] Task 28: "Coming soon" placeholder for the quiz from the stage completion screen (front end; test first) (P0)  [PLAN]
  - Story / criterion: US-CUS03-011 / AC-US-CUS03-011-10, AC-US-CUS03-011-12
  - Tests first: the button that leads to the quiz, and 'See my result', open the placeholder and never a missing page
  - Files: as the placeholder convention of `check-hf-fidelity`; register line naming US-CUS06-010 (quiz screens, sprint S26 or later)
  - Acceptance: no dead link on CUS-08; the placeholder is in the Coming soon register. Gate: tsc, `lint:structure` (back end and front end), `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 passed; red and green runs in test-results/unit/2026-12-28_task28/, gate note test-results/security/task28-gate.md.

- [x] Task 29: Step S31: HF fidelity check of all built screens, and the production build (P0)  [S31]
  - Story / criterion: none
  - Tests first: the run is the test (`npm run test:ux`), including the three states of HF-CUS-08 at 390 px
  - Files: `test-results/ux/<date>/`
  - Acceptance: every screen passes or has a difference the owner accepted; `next build` and the Storybook build succeed; the line `S31 HF fidelity: ...` is written. `NOT CHECKED` leaves the sprint open.
  - Completed: 2026-12-28 - HF FIDELITY: 14 of 14 screen states within 0.5 % (three new CUS-08 states 0.03 to 0.06 %), 51 browser checks; next build and Storybook build ok; pictures in test-results/ux/2026-12-28_s31/. Found and fixed: a screen with little text shrank to its content width (CSS). Found and logged: DEF-CUS-033 (logo letter, S4). STORYBOOK: 3 CUS-08 states, rows, mark and coming soon have stories; the stories were built, and were not compared with the mock-up one by one (the screens themselves were).

- [x] Task 30: Closing regression: re-run the baseline set plus the new tests (51 new test cases of the three stories: 21 J, 13 E, 8 P, 6 S, 3 C) and compare with the baseline by test name (P0)  [CLOSE]
  - Story / criterion: none (regression)
  - Tests first: none
  - Files: `test-results/regression/<date>_closing/`, `test-results/summary.md`
  - Acceptance: no earlier test lost or newly skipped; new tests pass; the `S` tests of all sprints pass; suites run twice with the same result; no open S1 or S2 defect.
  - Completed: 2026-12-28 - all suites twice with the same result (back end 3726, e2e 1, front-end unit 1325, browser 55); no test title removed or newly skipped; 51 new cases named in tests; two S4 defects open (DEF-CUS-033, 034). See test-results/summary.md.

- [x] Task 31: Release gate of R9 (S18 closes the release): run the regression of all releases and of S17, S17.5 and S18, and write the result into `RELEASE.md` (P0)  [GATE]
  - Story / criterion: none (regression)
  - Tests first: none
  - Files: `docs/releases/R9/test-results/regression/<date>_release/`, `docs/releases/R9/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`, the delivery status page
  - Reports: run `analyse-defect-trends` (`defect_trend.py`, `security_report.py`) on the register; save under `docs/reports/defects` and `docs/reports/security`; copy their first lines into the gate table.
  - Acceptance: defect trend and security defect report saved; UX fidelity line and go / no-go proposal written (the owner decides); the delivery status is refreshed.
  - Completed: 2026-12-28 - release gate written into RELEASE.md: all suites of R1 to R9 pass; reports saved under docs/reports; proposed go with one point to accept (401 not written to the security log); the owner decides.
