# TASKS · Sprint S09 · Release R5 (customer epic EPIC-CUS-02: session information, idle time-out and token renewal, session end, progress read)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS02-001, 002, 003 and 004. The four stories are the whole of S09 in the release plan (27 cards; the plan marks 001 and 003 as the pair that call each other's cards, 002 and 004 follow them). The cards are in one **build order** across the stories: the configuration, the exception and the settings provider of story 001 first, then the reader and the transformer, then the idle policy, the session repository method, the idle guard, the token refresher, the idle sweep and the refresh controller of story 003 (the guard needs the settings provider; the session controller of story 001 needs the guard, so it comes after it), then the session controller of 001, the session-end controller and its journey of 002, and last story 004 (migration, model, the three ports and their fakes, the repository, the service, the transformer, the controller and the tenancy probe). This differs from the order of each sub-task document in two places only: the cards of 003 are built before the controller of 001, and the cards of 004 follow the cards they need. The security `S` tests and the J and P tests are written inside the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R5/sprints/S09/test-results/` (`jest/` holds the Vitest results of the back-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). S09 is the first sprint of release R5 and has no screen, so there is no release gate and no UX task here; the release gate of R5 is run by S10.

Counts: 29 tasks = Task 0 baseline + 27 card tasks (US-CUS02-001: 6, 002: 2, 003: 6, 004: 13) + closing regression and close (Task 28).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` on the back end, `npm run lint:structure`, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S08 are reused (SessionGuard, RouteGuard, SessionService, SessionEnd, RefreshRotation, IdempotencyInterceptor, NoStoreInterceptor, FailClosedRunner, TenantContext, BaseModel and the rest named on the cards); the database, the clock and the systems of other epics (stage state, scores and rewards, certificate state) are ports with in-memory fakes. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S08: 2150 backend tests in 281 files, of which 94 are back-end security `S` tests, and 568 front-end tests in 51 files, of which 6 are `S` tests (100 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2150 backend tests, 1 e2e test and 568 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S09 holds no spec; `tsc` shows errors only in the copied skeletons. Housekeeping done by `/prd` so that the structure check passes at the baseline: the `.gitkeep` of `apps/customer-api/src/guards` was deleted (G5) and one B5 entry (the progress repository folder, owner = the card that builds `database.ts` and `index.ts`) was put in `structure-allowlist.json`.
  - Completed: 2026-12-27 - npm test 281 files / 2150 tests, npm run test:e2e 1 test, front end 51 files / 568 tests, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped, tsc 0 errors (back end and front end); equals the S08 closing run; saved in test-results/regression/2026-12-27_baseline/

- [x] Task 1: Build CustomerSessionConfig in customer-session.ts (write the test first, then the code) (P0)  [ST-CUS02-001-BE-05]
  - Story / criterion: US-CUS02-001 / AC-US-CUS02-001-04
  - Tests first: Cases TC-CUS02-001-S01. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up.
  - Files: source-code/backend/config/customer-session.ts; spec source-code/backend/config/customer-session.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/config/customer-session.ts
  - Security: A05 · AC-SEC-CUS-21-03 · new control (built here) · test TC-CUS02-001-S01
  - Acceptance: Every test of this card passes (TC-CUS02-001-S01). The security test TC-CUS02-001-S01 of AC-SEC-CUS-21-03 passes, and `@owasp A05 AC-SEC-CUS-21-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerSessionConfig built: idle 90, notice 20, longest 8 hours and sweep 15 minutes from typed settings, a bad value stops the start-up and names the setting (12 tests incl. S01); settings.example.env extended; @status built; red run first in jest/task1-customer-session-config-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build SessionNotFoundException in session-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS02-001-BE-06]
  - Story / criterion: US-CUS02-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS02-001.
  - Files: source-code/backend/libs/identity/src/errors/session-not-found.exception.ts; spec source-code/backend/libs/identity/src/errors/session-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/errors/session-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SessionNotFoundException built: standard 404 SESSION_NOT_FOUND, fixed message, cause kept for the log only (3 tests); exported from the identity library; red run first in jest/task2-session-not-found-exception-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build SessionSettingsProvider in session-settings-provider.service.ts (write the test first, then the code) (P0)  [ST-CUS02-001-BE-04]
  - Story / criterion: US-CUS02-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS02-001.
  - Files: source-code/backend/libs/identity/src/services/session-settings-provider.service.ts; spec source-code/backend/libs/identity/src/services/session-settings-provider.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/session-settings-provider.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SessionSettingsProvider built: forTenant reads the tenant times on each call, a phone with no phone time gets the kiosk values, no settings gives the typed defaults (9 tests; the 30 of the touched port folder also pass); SessionTimes got an optional phone block (port, fake, index); red run first in jest/task3-session-settings-provider-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build CustomerSessionReader in customer-session-reader.service.ts (write the test first, then the code) (P0)  [ST-CUS02-001-BE-03]
  - Story / criterion: US-CUS02-001 / AC-US-CUS02-001-01, AC-US-CUS02-001-02, AC-US-CUS02-001-03
  - Tests first: Cases TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/identity/src/services/customer-session-reader.service.ts; spec source-code/backend/libs/identity/src/services/customer-session-reader.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-session-reader.service.ts
  - Acceptance: Every test of this card passes (TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerSessionReader built: read gives the tenant idle and notice times (defaults 90 and 20), the phone times only on phones, the new times at the next read, name and language, no mobile number; an ended session, another customer or tenant gives SessionNotFoundException (15 tests: J01, J02, J03 and the refusals); red run first in jest/task4-customer-session-reader-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build SessionReadTransformer in session-read.transformer.ts (write the test first, then the code) (P0)  [ST-CUS02-001-BE-02]
  - Story / criterion: US-CUS02-001 / AC-US-CUS02-001-06
  - Tests first: Cases TC-CUS02-001-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/session-read.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/session-read.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/session-read.transformer.ts
  - Security: A02 · AC-SEC-CUS-20-04 · reuse ResponseMapper.map, NoStoreInterceptor.intercept · test TC-CUS02-001-S03
  - Acceptance: Every test of this card passes (TC-CUS02-001-S03). The security test TC-CUS02-001-S03 of AC-SEC-CUS-20-04 passes, and `@owasp A02 AC-SEC-CUS-20-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SessionReadTransformer built: only {data:{customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind}}, no mobile number in any spelling, malformed result refused (5 tests incl. S03); @owasp A02 AC-SEC-CUS-20-04 kept; red run first in jest/task5-session-read-transformer-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build IdleSessionPolicy in idle-session.policy.ts (write the test first, then the code) (P0)  [ST-CUS02-003-BE-04]
  - Story / criterion: US-CUS02-003 / supporting (no criterion of its own)
  - Tests first: Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS02-003.
  - Files: source-code/backend/libs/identity/src/policies/idle-session.policy.ts; spec source-code/backend/libs/identity/src/policies/idle-session.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/policies/idle-session.policy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - IdleSessionPolicy built: limitFor is idle plus notice of the tenant and device kind capped by the longest session, assertActive refuses a quiet session one second over the limit with 401 and passes the limit itself (10 tests); exported from the identity library; red run first in jest/task6-idle-session-policy-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build SessionRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS02-003-BE-05]
  - Story / criterion: US-CUS02-003 / supporting (no criterion of its own)
  - Tests first: Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS02-003.
  - Files: source-code/backend/libs/identity/src/repositories/session/contract.ts (extend), database.ts and in-memory.fakes.ts (extend); specs contract.spec.ts and database.spec.ts of the same folder
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/repositories/session/contract.ts (the copy did not overwrite the session repository of S03, so the card extends it by hand: `listIdleBefore` added to the contract, the SQL version and the fake)
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SessionRepository extended by hand with listIdleBefore (contract, SQL version with bound values and the in-memory fake): active sessions of the tenant seen before the cutoff, quietest first, limit checked, never another tenant (6 new tests, 24 in the folder); red run first in jest/task7-session-repository-idle-before-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build CustomerIdleGuard in customer-idle.guard.ts (write the test first, then the code) (P0)  [ST-CUS02-003-BE-02]
  - Story / criterion: US-CUS02-003 / AC-US-CUS02-003-01, AC-US-CUS02-003-02, AC-US-CUS02-003-04, AC-US-CUS02-003-05
  - Tests first: Cases TC-CUS02-003-J01, TC-CUS02-003-J02, TC-CUS02-003-S01, TC-CUS02-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/apps/customer-api/src/guards/customer-idle.guard.ts; spec source-code/backend/apps/customer-api/src/guards/customer-idle.guard.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/guards/customer-idle.guard.ts
  - Security: A04, A07 · AC-SEC-CUS-21-01 AC-SEC-CUS-21-04 · reuse FailClosedRunner.run, SessionService.validate · test TC-CUS02-003-S01, TC-CUS02-003-S03
  - Acceptance: Every test of this card passes (TC-CUS02-003-J01, TC-CUS02-003-J02, TC-CUS02-003-S01, TC-CUS02-003-S03). The security test TC-CUS02-003-S01 of AC-SEC-CUS-21-01 passes, and `@owasp A07 AC-SEC-CUS-21-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-003-S03 of AC-SEC-CUS-21-04 passes, and `@owasp A04 AC-SEC-CUS-21-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerIdleGuard built: idle limit of the tenant checked on every request from the server clock, past it the session is ended as an idle time-out and refused 401, a failing check refuses 403, use recorded (14 tests: J01, J02, S01, S03); must run before SessionGuard (DECISIONS-LOG); red run first in jest/task8-customer-idle-guard-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build CustomerTokenRefresher in customer-token-refresher.service.ts (write the test first, then the code) (P0)  [ST-CUS02-003-BE-03]
  - Story / criterion: US-CUS02-003 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS02-003.
  - Files: source-code/backend/libs/identity/src/services/customer-token-refresher.service.ts; spec source-code/backend/libs/identity/src/services/customer-token-refresher.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-token-refresher.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerTokenRefresher built: refresh checks the tenant idle limit, swaps the value once through RefreshRotation, writes both cookies; a quiet session is ended and refused, reuse ends the whole session (7 tests); exported; red run first in jest/task9-customer-token-refresher-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build CustomerIdleSweep in customer-idle-sweep.service.ts (write the test first, then the code) (P0)  [ST-CUS02-003-BE-06]
  - Story / criterion: US-CUS02-003 / AC-US-CUS02-003-03
  - Tests first: Cases TC-CUS02-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts; spec source-code/backend/apps/scheduler-job/src/services/customer-idle-sweep.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts
  - Security: A07 · AC-SEC-CUS-21-02 · reuse SessionEnd.end · test TC-CUS02-003-S02
  - Acceptance: Every test of this card passes (TC-CUS02-003-S02). The security test TC-CUS02-003-S02 of AC-SEC-CUS-21-02 passes, and `@owasp A07 AC-SEC-CUS-21-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerIdleSweep built: per tenant, the longest idle limit, sessions quiet since before it are ended through the shared end with the reason idle-timeout and an audit entry, a later request wins, one failure never stops the others (11 tests incl. S02); red run first in jest/task10-customer-idle-sweep-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build TokenRefreshController in token-refresh.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS02-003-BE-01]
  - Story / criterion: US-CUS02-003 / AC-US-CUS02-003-01, AC-US-CUS02-003-05
  - Tests first: Cases TC-CUS02-003-C04, TC-CUS02-003-P01, TC-CUS02-003-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/token-refresh.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts
  - Acceptance: Every test of this card passes (TC-CUS02-003-C04, TC-CUS02-003-P01, TC-CUS02-003-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. The route is signed-in only (it is not on the public-route list).
  - Completed: 2026-12-27 - closed refresh route, 204, cookie value, tenant of caller

- [x] Task 12: Build SessionController in session.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS02-001-BE-01]
  - Story / criterion: US-CUS02-001 / AC-US-CUS02-001-01, AC-US-CUS02-001-02, AC-US-CUS02-001-03, AC-US-CUS02-001-05
  - Tests first: Cases TC-CUS02-001-C06, TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/session.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/session.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session.controller.ts
  - Security: A01 · AC-SEC-CUS-02-X-01 · reuse SessionGuard.canActivate · test TC-CUS02-001-S02
  - Acceptance: Every test of this card passes (TC-CUS02-001-C06, TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02). The security test TC-CUS02-001-S02 of AC-SEC-CUS-02-X-01 passes, and `@owasp A01 AC-SEC-CUS-02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. The route is signed-in only (it is not on the public-route list).
  - Completed: 2026-12-27 - signed-in session read route with S02

- [x] Task 13: Build SessionEndController in session-end.controller.ts; with this task the J, P, S and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS02-002-BE-01]
  - Story / criterion: US-CUS02-002 / AC-US-CUS02-002-01, AC-US-CUS02-002-02, AC-US-CUS02-002-03, AC-US-CUS02-002-04, AC-US-CUS02-002-05, AC-US-CUS02-002-06, AC-US-CUS02-002-07, AC-US-CUS02-002-08
  - Tests first: Cases TC-CUS02-002-C05, TC-CUS02-002-J01, TC-CUS02-002-J02, TC-CUS02-002-J03, TC-CUS02-002-J04, TC-CUS02-002-J05, TC-CUS02-002-P01, TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-P04, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.ts
  - Security: A04, A07 · AC-SEC-CUS-20-01 AC-SEC-CUS-20-03 AC-SEC-CUS-22-02 · reuse IdempotencyInterceptor.intercept, SessionEnd.end, SessionGuard.canActivate · test TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03
  - Acceptance: Every test of this card passes (TC-CUS02-002-C05, TC-CUS02-002-J01, TC-CUS02-002-J02, TC-CUS02-002-J03, TC-CUS02-002-J04, TC-CUS02-002-J05, TC-CUS02-002-P01, TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-P04, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03). The security test TC-CUS02-002-S01 of AC-SEC-CUS-20-01 passes, and `@owasp A07 AC-SEC-CUS-20-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-002-S02 of AC-SEC-CUS-20-03 passes, and `@owasp A04 AC-SEC-CUS-20-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-002-S03 of AC-SEC-CUS-22-02 passes, and `@owasp A07 AC-SEC-CUS-22-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. The route is signed-in only (it is not on the public-route list).
  - Completed: 2026-12-27 - session end route with J, P, S, C tests

- [x] Task 14: Build SessionEndJourney in session-end.e2e.ts (write the test first, then the code) (P0)  [ST-CUS02-002-BE-02]
  - Story / criterion: US-CUS02-002 / AC-US-CUS02-002-09
  - Tests first: Cases TC-CUS02-002-S04. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/e2e/session-end.e2e.ts; spec source-code/backend/tests/e2e/session-end.e2e.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/e2e/session-end.e2e.ts
  - Security: A09 · AC-SEC-CUS-22-03 · reuse LogMasker.mask · test TC-CUS02-002-S04
  - Acceptance: Every test of this card passes (TC-CUS02-002-S04). The security test TC-CUS02-002-S04 of AC-SEC-CUS-22-03 passes, and `@owasp A09 AC-SEC-CUS-22-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - journey of the three ends with log scan

- [x] Task 15: Build CreateProgressMigration in YYYYMMDDHHmm_create_progress_table.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-12]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_progress_table.ts (the name the LLD gives, as in S03 to S06); its spec beside it
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_progress_table.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - progress table with tenant policy

- [x] Task 16: Build Progress in progress.model.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-04]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/models/progress.model.ts; spec source-code/backend/libs/learning/src/models/progress.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/models/progress.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - progress record with tenant scope

- [x] Task 17: Build StageStatePort in stage-state.port.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-06]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/stage-state.port.ts; spec source-code/backend/libs/learning/src/ports/stage-state.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - port and answer guards

- [x] Task 18: Build ResultsPort in results.port.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-08]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/results.port.ts; spec source-code/backend/libs/learning/src/ports/results.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - port and list guards

- [x] Task 19: Build CertificateStatePort in certificate-state.port.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-10]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/certificate-state.port.ts; spec source-code/backend/libs/learning/src/ports/certificate-state.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - port and answer guard

- [x] Task 20: Build InMemoryStageState in stage-state.fakes.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-07]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/stage-state.fakes.ts; spec source-code/backend/libs/learning/src/ports/stage-state.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - stage state stand-in

- [x] Task 21: Build InMemoryResults in results.fakes.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-09]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/results.fakes.ts; spec source-code/backend/libs/learning/src/ports/results.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - results stand-in

- [x] Task 22: Build InMemoryCertificateState in certificate-state.fakes.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-11]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/ports/certificate-state.fakes.ts; spec source-code/backend/libs/learning/src/ports/certificate-state.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - certificate state stand-in

- [x] Task 23: Build ProgressRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-05]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/libs/learning/src/repositories/progress/contract.ts, database.ts, index.ts, in-memory.fakes.ts; specs contract.spec.ts and database.spec.ts; remove the entry of this folder in source-code/backend/structure-allowlist.json
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/repositories/progress/contract.ts (copied as `contract.ts` only; the card builds `database.ts`, `index.ts` and `in-memory.fakes.ts` beside it)
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - repository with database and in-memory forms; B5 entry removed

- [x] Task 24: Build ProgressService in progress.service.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-03]
  - Story / criterion: US-CUS02-004 / AC-US-CUS02-004-01, AC-US-CUS02-004-02, AC-US-CUS02-004-03, AC-US-CUS02-004-05, AC-US-CUS02-004-06
  - Tests first: Cases TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/learning/src/services/progress.service.ts; spec source-code/backend/libs/learning/src/services/progress.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress.service.ts
  - Security: A01 · AC-SEC-CUS-02-X-02 AC-SEC-CUS-20-02 · reuse BaseModel.forTenant, TenantContext.requireTenant · test TC-CUS02-004-S02, TC-CUS02-004-S03
  - Acceptance: Every test of this card passes (TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03). The security test TC-CUS02-004-S02 of AC-SEC-CUS-02-X-02 passes, and `@owasp A01 AC-SEC-CUS-02-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-004-S03 of AC-SEC-CUS-20-02 passes, and `@owasp A01 AC-SEC-CUS-20-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - progress read service

- [x] Task 25: Build ProgressTransformer in progress.transformer.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-02]
  - Story / criterion: US-CUS02-004 / AC-US-CUS02-004-07
  - Tests first: Cases TC-CUS02-004-S04. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/progress.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/progress.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress.transformer.ts
  - Security: A02 · AC-SEC-CUS-02-X-05 · reuse NoStoreInterceptor.intercept · test TC-CUS02-004-S04
  - Acceptance: Every test of this card passes (TC-CUS02-004-S04). The security test TC-CUS02-004-S04 of AC-SEC-CUS-02-X-05 passes, and `@owasp A02 AC-SEC-CUS-02-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - progress answer transformer

- [x] Task 26: Build ProgressController in progress.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS02-004-BE-01]
  - Story / criterion: US-CUS02-004 / AC-US-CUS02-004-01, AC-US-CUS02-004-02, AC-US-CUS02-004-03, AC-US-CUS02-004-04
  - Tests first: Cases TC-CUS02-004-C02, TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/programme/progress.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/programme/progress.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress.controller.ts
  - Security: A01 · AC-SEC-CUS-02-X-01 · reuse SessionGuard.canActivate · test TC-CUS02-004-S01
  - Acceptance: Every test of this card passes (TC-CUS02-004-C02, TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01). The security test TC-CUS02-004-S01 of AC-SEC-CUS-02-X-01 passes, and `@owasp A01 AC-SEC-CUS-02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. The route is signed-in only (it is not on the public-route list).
  - Completed: 2026-12-27 - progress read route with P, C and S01

- [x] Task 27: Build TenancyProbe in tenancy-probe.ts (write the test first, then the code) (P0)  [ST-CUS02-004-BE-13]
  - Story / criterion: US-CUS02-004 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS02-004.
  - Files: source-code/backend/tests/tenancy/tenancy-probe.ts (extend); spec source-code/backend/tests/tenancy/tenancy-probe.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/tenancy/tenancy-probe.ts (the copy did not overwrite the tenancy probe of S06, so the card extends it by hand)
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - progress table on the tenancy probe list

## Closing

- [x] Task 28: Regression and close: re-run the baseline set plus the new tests (the 44 new test cases of the four stories: 14 `S` tests, 13 J, 13 P and 4 C, plus the unit tests of the 27 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; write `test-results/summary.md`, the S09 rows and figures in `docs/releases/R5/RELEASE.md` section 4, the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: US-CUS02-001, US-CUS02-002, US-CUS02-003, US-CUS02-004
  - Tests first: none; the run is the test
  - Files: `docs/releases/R5/sprints/S09/test-results/summary.md`, `docs/releases/R5/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2150 backend and the 568 front-end tests of S01 to S08) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the four stories show their results (14 `S` tests: 3 + 4 + 3 + 4); the project shows 100 + 14 = 114 `S` tests; the structure allow-list is empty again; S09 is not the closing sprint of R5, so no release gate is run (S10 runs it). Pipeline steps are not marked done.
  - Completed: 2026-12-27 - closing regression green, summary and indexes written
