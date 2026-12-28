# TASKS · Sprint S20 · Release R10 (customer epic EPIC-CUS-04; closes R10)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS04-003, 004, 015 and 016: the whole of S20 in the release plan (29 cards). Back end only: no screen. Cards are in dependency order. Dates: to be set.

Built 29 Dec 2026. The unit tests are grouped in `question-rules.spec.ts`, `speech-call.spec.ts` and `assistant-outside-calls.spec.ts`; one gate note covers all tasks.

Rules for every task: write the test first and see it fail, build, see it pass, then the gate. No new npm package without the owner's yes. The chat and the speech provider are behind ports with stand-ins; EPIC-CUS-05 builds the real adapters.

- [x] Task 0: Baseline: run every test of the earlier sprints and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; reference: back end 513 files and 3773 tests, 1 e2e, front end 126 files and 1329 tests, 55 browser checks
  - Acceptance: every earlier test is green; the four copied S20 test skeletons show as suites with no test.

- [x] Task 1: Build ProviderFailedException (write the test first, then the code) (P0)  [ST-CUS04-016-BE-03]
  - Story / criterion: US-CUS04-016
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-016.
  - Files: source-code/backend/libs/speech/src/errors/provider-failed.exception.ts; spec source-code/backend/libs/speech/src/errors/provider-failed.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/errors/provider-failed.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 2: Build ClipDisposer (write the test first, then the code) (P0)  [ST-CUS04-016-BE-02]
  - Story / criterion: US-CUS04-016
  - Tests first: Cases TC-CUS04-016-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/speech/src/services/clip-disposer.service.ts; spec source-code/backend/libs/speech/src/services/clip-disposer.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/clip-disposer.service.ts
  - Security: A02 · AC-SEC-CUS-04-X-03 · The clip is deleted after the call
  - Acceptance: Every test of this card passes (TC-CUS04-016-S02). The security test TC-CUS04-016-S02 of AC-SEC-CUS-04-X-03 passes, and `@owasp A02 AC-SEC-CUS-04-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 3: Build ChatAnswer (write the test first, then the code) (P0)  [ST-CUS04-015-BE-01]
  - Story / criterion: US-CUS04-015
  - Tests first: Cases TC-CUS04-015-E01, TC-CUS04-015-E02, TC-CUS04-015-E03, TC-CUS04-015-E04, TC-CUS04-015-E05, TC-CUS04-015-E06, TC-CUS04-015-E07, TC-CUS04-015-P01, TC-CUS04-015-P02, TC-CUS04-015-P03, TC-CUS04-015-P04, TC-CUS04-015-P05, TC-CUS04-015-P06, TC-CUS04-015-P07. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/interfaces/chat-answer.interface.ts; spec source-code/backend/libs/assistant/src/interfaces/chat-answer.interface.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/interfaces/chat-answer.interface.ts
  - Acceptance: Every test of this card passes (TC-CUS04-015-E01, TC-CUS04-015-E02, TC-CUS04-015-E03, TC-CUS04-015-E04, TC-CUS04-015-E05, TC-CUS04-015-E06, TC-CUS04-015-E07, TC-CUS04-015-P01, TC-CUS04-015-P02, TC-CUS04-015-P03, TC-CUS04-015-P04, TC-CUS04-015-P05, TC-CUS04-015-P06, TC-CUS04-015-P07). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 4: Build ChatUnavailableException (write the test first, then the code) (P0)  [ST-CUS04-015-BE-04]
  - Story / criterion: US-CUS04-015
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-015.
  - Files: source-code/backend/libs/assistant/src/errors/chat-unavailable.exception.ts; spec source-code/backend/libs/assistant/src/errors/chat-unavailable.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/chat-unavailable.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 5: Build ChatAnswerInvalidException (write the test first, then the code) (P0)  [ST-CUS04-015-BE-05]
  - Story / criterion: US-CUS04-015
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-015.
  - Files: source-code/backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts; spec source-code/backend/libs/assistant/src/errors/chat-answer-invalid.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/chat-answer-invalid.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 6: Build QuestionInProgressException (write the test first, then the code) (P0)  [ST-CUS04-003-BE-08]
  - Story / criterion: US-CUS04-003
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/libs/assistant/src/errors/question-in-progress.exception.ts; spec source-code/backend/libs/assistant/src/errors/question-in-progress.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/question-in-progress.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 7: Build SpeechFailedException (write the test first, then the code) (P0)  [ST-CUS04-004-BE-07]
  - Story / criterion: US-CUS04-004
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS04-004.
  - Files: source-code/backend/libs/assistant/src/errors/speech-failed.exception.ts; spec source-code/backend/libs/assistant/src/errors/speech-failed.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/errors/speech-failed.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 8: Build AssistantThreatNote (write the test first, then the code) (P0)  [ST-CUS04-015-IN-01]
  - Story / criterion: US-CUS04-015
  - Tests first: Cases TC-CUS04-015-S03. Review: the reviewer signs the document once; no test code.
  - Files: docs/foundation/threat-notes/THREAT-NOTE-assistant.md
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-assistant.md
  - Security: A04 · AC-SEC-CUS-04-X-01 · A threat note for the assistant exists with the control for each abuse case
  - Acceptance: Every test of this card passes (TC-CUS04-015-S03). The security test TC-CUS04-015-S03 of AC-SEC-CUS-04-X-01 passes, and `@owasp A04 AC-SEC-CUS-04-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 9: PLAN: the ports and in-memory stubs for the chat (`ConversationPort.ask`) and the speech provider (`SpeechPort.toText`), whose real classes EPIC-CUS-05 builds (owner, 29 Dec 2026) (P0)  [PLAN]
  - Story / criterion: US-CUS04-003, 004 / supporting
  - Tests first: contract test of each port against its stub
  - Files: source-code/backend/libs/assistant/src/ports/conversation.port.ts and speech port, their fakes and specs; LLD and pseudo-code (archive first)
  - Acceptance: the stubs can be told what to answer, to fail and to be slow. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 10: Build AssistantOutsideCalls (write the test first, then the code) (P0)  [ST-CUS04-015-BE-06]
  - Story / criterion: US-CUS04-015
  - Tests first: Cases TC-CUS04-015-S02, TC-CUS04-015-S04. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up.
  - Files: source-code/backend/config/assistant-outside-calls.ts; spec source-code/backend/config/assistant-outside-calls.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/config/assistant-outside-calls.ts
  - Security: A02, A10 · AC-SEC-CUS-04-X-02; AC-SEC-CUS-10-09 · Chat and speech keys are read from the key service only; The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer
  - Acceptance: Every test of this card passes (TC-CUS04-015-S02, TC-CUS04-015-S04). The security test TC-CUS04-015-S02 of AC-SEC-CUS-10-09 passes, and `@owasp A10 AC-SEC-CUS-10-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-015-S04 of AC-SEC-CUS-04-X-02 passes, and `@owasp A02 AC-SEC-CUS-04-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 11: Build SpeechCallRunner (write the test first, then the code) (P0)  [ST-CUS04-016-BE-01]
  - Story / criterion: US-CUS04-016
  - Tests first: Cases TC-CUS04-016-E01, TC-CUS04-016-P01, TC-CUS04-016-S01, TC-CUS04-016-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/speech/src/services/speech-call-runner.service.ts; spec source-code/backend/libs/speech/src/services/speech-call-runner.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/speech-call-runner.service.ts
  - Security: A02 · AC-SEC-CUS-04-X-02; AC-SEC-CUS-10-12 · The speech key is read from the key service only; No voice recording, name or number is stored; log lines are masked
  - Acceptance: Every test of this card passes (TC-CUS04-016-E01, TC-CUS04-016-P01, TC-CUS04-016-S01, TC-CUS04-016-S03). The security test TC-CUS04-016-S01 of AC-SEC-CUS-04-X-02 passes, and `@owasp A02 AC-SEC-CUS-04-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-016-S03 of AC-SEC-CUS-10-12 passes, and `@owasp A02 AC-SEC-CUS-10-12` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 12: Build SpeechCallApiSpec (write the test first, then the code) (P0)  [ST-CUS04-016-IN-01]
  - Story / criterion: US-CUS04-016
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-016.
  - Files: source-code/backend/tests/api/speech-call.api.spec.ts; spec source-code/backend/tests/api/speech-call.api.spec.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/speech-call.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 13: Build ChatResultValidator (write the test first, then the code) (P0)  [ST-CUS04-015-BE-02]
  - Story / criterion: US-CUS04-015
  - Tests first: Cases TC-CUS04-015-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/chat-result-validator.service.ts; spec source-code/backend/libs/assistant/src/services/chat-result-validator.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-result-validator.service.ts
  - Security: A04 · AC-SEC-CUS-10-08 · An incomplete chat answer shows nothing and returns the try-again message
  - Acceptance: Every test of this card passes (TC-CUS04-015-S01). The security test TC-CUS04-015-S01 of AC-SEC-CUS-10-08 passes, and `@owasp A04 AC-SEC-CUS-10-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 14: Build QuestionLimitsPolicy (write the test first, then the code) (P0)  [ST-CUS04-003-BE-07]
  - Story / criterion: US-CUS04-003
  - Tests first: Cases TC-CUS04-003-S01. Unit test: each rule at its limit, one below and one above.
  - Files: source-code/backend/libs/assistant/src/policies/question-limits.policy.ts; spec source-code/backend/libs/assistant/src/policies/question-limits.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/question-limits.policy.ts
  - Security: A03 · AC-SEC-CUS-10-03 · An empty, too long or wrong-language question is refused naming the field
  - Acceptance: Every test of this card passes (TC-CUS04-003-S01). The security test TC-CUS04-003-S01 of AC-SEC-CUS-10-03 passes, and `@owasp A03 AC-SEC-CUS-10-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 15: Build QuestionStateStore (write the test first, then the code) (P0)  [ST-CUS04-003-BE-06]
  - Story / criterion: US-CUS04-003
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/libs/assistant/src/services/question-state.service.ts; spec source-code/backend/libs/assistant/src/services/question-state.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-state.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 16: Build ChatAnswerMapper (write the test first, then the code) (P0)  [ST-CUS04-015-BE-03]
  - Story / criterion: US-CUS04-015
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS04-015.
  - Files: source-code/backend/libs/assistant/src/services/chat-answer-mapper.service.ts; spec source-code/backend/libs/assistant/src/services/chat-answer-mapper.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/chat-answer-mapper.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 17: Build ChatHandoffApiSpec (write the test first, then the code) (P0)  [ST-CUS04-015-IN-02]
  - Story / criterion: US-CUS04-015
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-015.
  - Files: source-code/backend/tests/api/chat-handoff.api.spec.ts; spec source-code/backend/tests/api/chat-handoff.api.spec.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/chat-handoff.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 18: Build AskTextRequestDto (write the test first, then the code) (P0)  [ST-CUS04-003-BE-02]
  - Story / criterion: US-CUS04-003
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-request.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 19: Build AskTextResponseDto (write the test first, then the code) (P0)  [ST-CUS04-003-BE-03]
  - Story / criterion: US-CUS04-003
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-text-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 20: Build AskTextTransformer (write the test first, then the code) (P0)  [ST-CUS04-003-BE-04]
  - Story / criterion: US-CUS04-003
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/apps/customer-api/src/transformer/ask-text.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/ask-text.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-text.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 21: Build QuestionIntakeService (write the test first, then the code) (P0)  [ST-CUS04-003-BE-05]
  - Story / criterion: US-CUS04-003
  - Tests first: Cases TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/question-intake.service.ts; spec source-code/backend/libs/assistant/src/services/question-intake.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/question-intake.service.ts
  - Security: A04 · AC-SEC-CUS-10-06; AC-SEC-CUS-10-08 · The same question with the same key has no second effect and no second log; When the chat fails or does not answer, nothing unchecked is shown; the try-again message is returned
  - Acceptance: Every test of this card passes (TC-CUS04-003-J01, TC-CUS04-003-J02, TC-CUS04-003-J03, TC-CUS04-003-J04, TC-CUS04-003-J05, TC-CUS04-003-J06, TC-CUS04-003-J07, TC-CUS04-003-J08, TC-CUS04-003-S02, TC-CUS04-003-S04). The security test TC-CUS04-003-S02 of AC-SEC-CUS-10-06 passes, and `@owasp A04 AC-SEC-CUS-10-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-003-S04 of AC-SEC-CUS-10-08 passes, and `@owasp A04 AC-SEC-CUS-10-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 22: Build AskTextController (write the test first, then the code) (P0)  [ST-CUS04-003-BE-01]
  - Story / criterion: US-CUS04-003
  - Tests first: Cases TC-CUS04-003-C03, TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assistant/ask-text.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-text.controller.ts
  - Security: A04, A05 · AC-SEC-CUS-10-07; AC-SEC-CUS-10-14 · Questions above the stated rate in a minute are limited; A failure answers with the standard body
  - Acceptance: Every test of this card passes (TC-CUS04-003-C03, TC-CUS04-003-P01, TC-CUS04-003-P02, TC-CUS04-003-P03, TC-CUS04-003-P04, TC-CUS04-003-P05, TC-CUS04-003-P06, TC-CUS04-003-P07, TC-CUS04-003-P08, TC-CUS04-003-S03, TC-CUS04-003-S05). The security test TC-CUS04-003-S03 of AC-SEC-CUS-10-07 passes, and `@owasp A04 AC-SEC-CUS-10-07` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS04-003-S05 of AC-SEC-CUS-10-14 passes, and `@owasp A05 AC-SEC-CUS-10-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 23: Build AskTextApiSpec (write the test first, then the code) (P0)  [ST-CUS04-003-IN-01]
  - Story / criterion: US-CUS04-003
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-003.
  - Files: source-code/backend/tests/api/ask-text.api.spec.ts; spec source-code/backend/tests/api/ask-text.api.spec.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-text.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 24: Build SpeechClipPolicy (write the test first, then the code) (P0)  [ST-CUS04-004-BE-06]
  - Story / criterion: US-CUS04-004
  - Tests first: Cases TC-CUS04-004-S01. Unit test: each rule at its limit, one below and one above.
  - Files: source-code/backend/libs/assistant/src/policies/speech-clip.policy.ts; spec source-code/backend/libs/assistant/src/policies/speech-clip.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/policies/speech-clip.policy.ts
  - Security: A03 · AC-SEC-CUS-10-05 · A clip of the wrong type, too long or too large is refused and not kept
  - Acceptance: Every test of this card passes (TC-CUS04-004-S01). The security test TC-CUS04-004-S01 of AC-SEC-CUS-10-05 passes, and `@owasp A03 AC-SEC-CUS-10-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 25: Build AskSpeechRequestDto (write the test first, then the code) (P0)  [ST-CUS04-004-BE-02]
  - Story / criterion: US-CUS04-004
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-004.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-request.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 26: Build AskSpeechResponseDto (write the test first, then the code) (P0)  [ST-CUS04-004-BE-03]
  - Story / criterion: US-CUS04-004
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS04-004.
  - Files: source-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/dtos/assistant/ask-speech-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 27: Build AskSpeechTransformer (write the test first, then the code) (P0)  [ST-CUS04-004-BE-04]
  - Story / criterion: US-CUS04-004
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS04-004.
  - Files: source-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/transformer/ask-speech.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 28: Build SpeechIntakeService (write the test first, then the code) (P0)  [ST-CUS04-004-BE-05]
  - Story / criterion: US-CUS04-004
  - Tests first: Cases TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/assistant/src/services/speech-intake.service.ts; spec source-code/backend/libs/assistant/src/services/speech-intake.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/speech-intake.service.ts
  - Security: A02 · AC-SEC-CUS-04-X-03 · The clip is deleted when the text is back or the call has failed
  - Acceptance: Every test of this card passes (TC-CUS04-004-J01, TC-CUS04-004-J02, TC-CUS04-004-J03, TC-CUS04-004-J04, TC-CUS04-004-S02). The security test TC-CUS04-004-S02 of AC-SEC-CUS-04-X-03 passes, and `@owasp A02 AC-SEC-CUS-04-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 29: Build AskSpeechController (write the test first, then the code) (P0)  [ST-CUS04-004-BE-01]
  - Story / criterion: US-CUS04-004
  - Tests first: Cases TC-CUS04-004-C04, TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/apps/customer-api/src/controllers/assistant/ask-speech.controller.ts
  - Acceptance: Every test of this card passes (TC-CUS04-004-C04, TC-CUS04-004-P01, TC-CUS04-004-P02, TC-CUS04-004-P03, TC-CUS04-004-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 30: Build AskSpeechApiSpec (write the test first, then the code) (P0)  [ST-CUS04-004-IN-01]
  - Story / criterion: US-CUS04-004
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS04-004.
  - Files: source-code/backend/tests/api/ask-speech.api.spec.ts; spec source-code/backend/tests/api/ask-speech.api.spec.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-speech.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc, `lint:structure`, lint, `npm audit --omit=dev`, Semgrep on the changed files, check for secrets, gate note in `test-results/security/`.

- [x] Task 31: Closing regression: re-run the baseline set plus the new tests (56 new test cases), run twice (P0)  [CLOSE]
  - Acceptance: no earlier test lost or newly skipped; the `S` tests of all sprints pass; no open S1 or S2 defect.
  - Files: `test-results/regression/<date>_closing/`, `test-results/summary.md`, `WALKTHROUGH.md`

- [x] Task 32: Release gate of R10 (S20 closes the release) (P0)  [GATE]
  - Files: `docs/releases/R10/RELEASE.md`, `test-results-index/INDEX.md`, defect trend and security reports, delivery status
  - Acceptance: go / no-go proposal written; the owner decides.
