# TASKS · Sprint S07 · Release R4 (customer epic EPIC-CUS-01: the customer's language is saved)

Made by `/prd` (skill `prd-from-lld`) from the sub-task document of US-CUS01-006. The cards are in the work order of that document: the exception first, then the service that throws it, the DTO, the transformer, and the controller last (it holds the test pack of the story). Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R4/sprints/S07/test-results/` (`jest/` holds the Vitest unit and API results, `security/` the security gate note of each task, `regression/` the baseline and closing runs). S07 is the first sprint of release R4 and has no screen, so there is no release gate and no UX task here; the release gate of R4 is run by S08.

Counts: 7 tasks = Task 0 baseline + 5 card tasks (US-CUS01-006: BE-01 to BE-05) + closing regression and close (Task 6).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` on the task's files, `npm run lint:structure`, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S06 are reused; the database is a port with an in-memory fake. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S06: 2117 backend tests in 276 files, of which 94 are security `S` tests; `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end (72 tests), plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2117 backend tests and 72 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S07 holds no spec; `tsc` shows errors only in the copied skeletons.
  - Completed: 2026-12-27 - npm test 276 files / 2117 tests, npm run test:e2e 1 test, front end 72 tests, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped, tsc 0 errors; equals the S06 closing run; saved in test-results/regression/2026-12-27_baseline/

- [x] Task 1: Build ProfileNotFoundException in profile-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-006-BE-05]
  - Story / criterion: US-CUS01-006 / supporting (no criterion of its own)
  - Tests first: unit test profile-not-found.exception.spec.ts beside the class (standard 404 body, fixed message, no personal data, cause not in the body)
  - Files: source-code/backend/libs/identity/src/errors/profile-not-found.exception.ts; spec source-code/backend/libs/identity/src/errors/profile-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/profile-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ProfileNotFoundException built: standard 404 PROFILE_NOT_FOUND, fixed message, cause kept for the log only (3 tests); red run first in jest/task1-profile-not-found-exception-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build CustomerProfileService in customer-profile.service.ts (write the test first, then the code) (P0)  [ST-CUS01-006-BE-04]
  - Story / criterion: US-CUS01-006 / AC-US-CUS01-006-01
  - Tests first: TC-CUS01-006-J01; unit test customer-profile.service.spec.ts beside the class (one case per step and one per refusal: tenant from TenantContext, customer from the caller id, ProfileNotFoundException if none, a repeat of the same value has no second effect, the next sign-in reads the new language)
  - Files: source-code/backend/libs/identity/src/services/customer-profile.service.ts; spec source-code/backend/libs/identity/src/services/customer-profile.service.spec.ts; export in source-code/backend/libs/identity/src/index.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-profile.service.ts
  - Acceptance: Every test of this card passes (TC-CUS01-006-J01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerProfileService built with 9 tests (tenant from the context, caller from the token, 404, repeat changes nothing, 422 for another language, race re-read); exported from the identity library; red run first in jest/task2-customer-profile-service-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build ProfileLanguageDto in profile-language.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-006-BE-02]
  - Story / criterion: US-CUS01-006 / supporting (no criterion of its own)
  - Tests first: unit test profile-language.dto.spec.ts beside the class (language en or hi only; Idempotency-Key 16 to 64 plain characters; an unknown field is refused)
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/profile-language.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ProfileLanguageDto built with 5 tests (en or hi only, no customer id, hostile text refused, key header 16 to 64); red run first in jest/task3-profile-language-dto-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build ProfileLanguageTransformer in profile-language.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-006-BE-03]
  - Story / criterion: US-CUS01-006 / supporting (no criterion of its own)
  - Tests first: unit test profile-language.transformer.spec.ts beside the class (the answer is {data:{language}} and nothing else; a secret or personal field in the input never comes out)
  - Files: source-code/backend/apps/customer-api/src/transformer/profile-language.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/profile-language.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/profile-language.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ProfileLanguageTransformer built with 3 tests (only {data:{language}}, no other field, invalid result refused); red run first in jest/task4-profile-language-transformer-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build ProfileController in profile.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-006-BE-01]
  - Story / criterion: US-CUS01-006 / AC-US-CUS01-006-01
  - Tests first: TC-CUS01-006-C10, TC-CUS01-006-P01; API test profile.controller.spec.ts beside the class (good call 200 {data:{language}}, 422 for a bad language or an unknown field, refusal without a session, repeat with the same Idempotency-Key has no second effect, the next sign-in answer carries the saved language)
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/profile.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/profile.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/profile.controller.ts
  - Acceptance: Every test of this card passes (TC-CUS01-006-C10, TC-CUS01-006-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. The route is signed-in only (it is not on the public-route list).
  - Completed: 2026-12-27 - ProfileController built with 13 tests (P01 good call, repeat, refusals 401, 403, 404, 422, 400; C10 contract check; route not public); the P and C tests of the story are real; red run first in jest/task5-profile-controller-red.log; gate in test-results/security/task5-security-gate.md

## Closing

- [x] Task 6: Regression and close: re-run the baseline set plus the new tests (the 3 new test cases J01, P01, C10 and the unit tests of the five cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; write `test-results/summary.md`, the S07 rows and figures in `docs/releases/R4/RELEASE.md` section 4, the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: US-CUS01-006
  - Tests first: none; the run is the test
  - Files: `docs/releases/R4/sprints/S07/test-results/summary.md`, `docs/releases/R4/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2117 backend and the 72 front-end tests of S01 to S06) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the project still shows 94 `S` tests; S07 is not the closing sprint of R4, so no release gate is run. Pipeline steps are not marked done.
  - Completed: 2026-12-27 - closing regression (281 files, 2150 tests, 0 skipped, all 2115 distinct earlier names present, 33 new tests, e2e 1, front end 72, structure pass, audit 0, tsc 0) in test-results/regression/2026-12-27_closing/; summary in test-results/summary.md; 94 S tests still pass; no release gate (S08 closes R4)
