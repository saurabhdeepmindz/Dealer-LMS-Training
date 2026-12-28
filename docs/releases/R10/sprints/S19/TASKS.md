# TASKS · Sprint S19 · Release R10 (customer epic EPIC-CUS-04)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS04-006 and US-CUS04-007: the whole of S19 in the release plan (12 cards: 9 and 3). Back end only: no screen, so no step S31 task. The test pack that each sub-task document gives to one card is written inside the task of the card that owns each behaviour. Dates: to be set. No code is written by this file.

Results go to `docs/releases/R10/sprints/S19/test-results/`.

Counts: 15 tasks = baseline + 12 card tasks + 1 port task + closing regression.

Rules for every task: write the test first and see it fail (red run saved), build, see it pass, then the gate. No new npm package without the owner's yes. Reuse the platform classes named on the cards. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (`npm test`, `npm run test:e2e`, `lint:structure`, `tsc`, audit in `source-code/backend`; `npm run test:unit`, `npm run test:ux`, `lint:structure`, `tsc`, `next build`, Storybook build in `source-code/frontend`) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; reference counts of the S18 closing run: back end 500 files and 3726 tests, 1 e2e, front end 125 files and 1325 tests, 55 browser checks
  - Files: none
  - Acceptance: every earlier test is green. Known and expected until their cards: the two copied test skeletons `tests/api/assistant-messages.api.spec.ts` and `tests/api/answer-recording.api.spec.ts` show as suites with no test. Anything else stops the sprint.
  - Completed: 2026-12-28 - baseline saved; back end 3726 and e2e 1, front end 1325 and 55 browser checks, builds and audit ok.

- [x] Task 1: Build MessageSetMissingException (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-08]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/libs/assistant/src/errors/message-set-missing.exception.ts; spec source-code/backend/libs/assistant/src/errors/message-set-missing.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/message-set-missing.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 2: Build TenantMessagesPort (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-06]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/libs/assistant/src/ports/tenant-messages.port.ts; spec source-code/backend/libs/assistant/src/ports/tenant-messages.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 3: Build InMemoryTenantMessages (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-07]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/libs/assistant/src/ports/tenant-messages.fakes.ts; spec source-code/backend/libs/assistant/src/ports/tenant-messages.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/tenant-messages.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 4: Build AssistantMessagesService (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-04]
  - Story / criterion: US-CUS04-006 / AC-US-CUS04-006-01, AC-US-CUS04-006-02, AC-US-CUS04-006-03, AC-US-CUS04-006-04, AC-US-CUS04-006-05
  - Tests first: Cases TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/assistant-messages.service.ts; spec source-code/backend/libs/assistant/src/services/assistant-messages.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/assistant-messages.service.ts
  - Acceptance: Every test of this card passes (TC-CUS04-006-J01, TC-CUS04-006-J02, TC-CUS04-006-J03, TC-CUS04-006-J04, TC-CUS04-006-J05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 5: Build StandardWording (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-05]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/libs/assistant/src/constants/standard-wording.ts; spec source-code/backend/libs/assistant/src/constants/standard-wording.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/constants/standard-wording.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 6: Build AssistantMessagesResponseDto (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-02]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/assistant-messages-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 7: Build AssistantMessagesTransformer (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-03]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/assistant-messages.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/assistant-messages.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 8: Build AssistantMessagesController (back end; write the test first, then the code) (P0)  [ST-CUS04-006-BE-01]
  - Story / criterion: US-CUS04-006 / AC-US-CUS04-006-01, AC-US-CUS04-006-02, AC-US-CUS04-006-03, AC-US-CUS04-006-04, AC-US-CUS04-006-05, AC-US-CUS04-006-06
  - Tests first: Cases TC-CUS04-006-C06, TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/assistant-messages.controller.ts
  - Security: A01 · AC-SEC-CUS-10-01 · The message set is refused without a customer session
  - Acceptance: Every test of this card passes (TC-CUS04-006-C06, TC-CUS04-006-P01, TC-CUS04-006-P02, TC-CUS04-006-P03, TC-CUS04-006-P04, TC-CUS04-006-P05, TC-CUS04-006-S01). The security test TC-CUS04-006-S01 of AC-SEC-CUS-10-01 passes, and `@owasp A01 AC-SEC-CUS-10-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 9: Build AssistantMessagesApiSpec (back end; write the test first, then the code) (P0)  [ST-CUS04-006-IN-01]
  - Story / criterion: US-CUS04-006 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-006.
  - Files: source-code/backend/tests/api/assistant-messages.api.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/assistant-messages.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 10: Build RecordWriteException (back end; write the test first, then the code) (P0)  [ST-CUS04-007-BE-02]
  - Story / criterion: US-CUS04-007 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-007.
  - Files: source-code/backend/libs/assistant/src/errors/record-write.exception.ts; spec source-code/backend/libs/assistant/src/errors/record-write.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/record-write.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 11: PLAN: the ports and in-memory stubs of the unanswered-question recorder and the answer log (classes of EPIC-CUS-05, built in S23); add them to the LLD and its pseudo-code (P0)  [PLAN]
  - Story / criterion: US-CUS04-007 / supporting
  - Tests first: contract test of each port against its stub
  - Files: source-code/backend/libs/assistant/src/ports/unanswered-question.port.ts, unanswered-question.fakes.ts, answer-log.port.ts, answer-log.fakes.ts and their specs; LLD section 3 and pseudo-code (archive the old LLD first)
  - Acceptance: the stubs keep the record in memory and can be told to fail; the method names are those of EPIC-CUS-05 (`record`, `append`); check_pseudo passes. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - four port and stub files; LLD section "Changed on 28 Dec 2026 (S19)"; check_pseudo pass.

- [x] Task 12: Build AnswerRecordingService (back end; write the test first, then the code) (P0)  [ST-CUS04-007-BE-01]
  - Story / criterion: US-CUS04-007 / AC-US-CUS04-007-01, AC-US-CUS04-007-02, AC-US-CUS04-007-03, AC-US-CUS04-007-04
  - Tests first: Cases TC-CUS04-007-J01, TC-CUS04-007-J02, TC-CUS04-007-P01, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/answer-recording.service.ts; spec source-code/backend/libs/assistant/src/services/answer-recording.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/answer-recording.service.ts
  - Security: A02, A09 · AC-SEC-CUS-10-12; AC-SEC-CUS-10-13 · No voice, name or mobile number is stored with the unanswered question; log lines are masked; Each answer writes an audit entry with question, answer version or model, time and result
  - Acceptance: Every test of this card passes (TC-CUS04-007-J01, TC-CUS04-007-J02, TC-CUS04-007-P01, TC-CUS04-007-P02, TC-CUS04-007-S01, TC-CUS04-007-S02). The security test TC-CUS04-007-S01 of AC-SEC-CUS-10-12 passes, and `@owasp A02 AC-SEC-CUS-10-12` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-007-S02 of AC-SEC-CUS-10-13 passes, and `@owasp A09 AC-SEC-CUS-10-13` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 13: Build AnswerRecordingApiSpec (back end; write the test first, then the code) (P0)  [ST-CUS04-007-IN-01]
  - Story / criterion: US-CUS04-007 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-007.
  - Files: source-code/backend/tests/api/answer-recording.api.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/answer-recording.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.
  - Completed: 2026-12-28 - tests green (test-results/unit/green-s19.log; red run in unit/2026-12-28_red/); gate test-results/security/s19-gate.md.

- [x] Task 14: Closing regression: re-run the baseline set plus the new tests (18 new test cases: 7 J, 7 P, 3 S, 1 C), run twice, and compare with the baseline by test name (P0)  [CLOSE]
  - Story / criterion: none (regression)
  - Tests first: none
  - Files: `test-results/regression/<date>_closing/`, `test-results/summary.md`, `WALKTHROUGH.md`
  - Acceptance: no earlier test lost or newly skipped; new tests pass; the `S` tests of all sprints pass; no open S1 or S2 defect. The sprint does not close R10 (S20 does), so there is no release gate.
  - Completed: 2026-12-28 - back end 3771 and e2e 1, twice; front end not run again (no change); summary and walkthrough written.
