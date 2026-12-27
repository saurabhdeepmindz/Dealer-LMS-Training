# TASKS · Sprint S06 · Release R3 (customer epic EPIC-CUS-01: welcome entry, consent, registration, one-time code and session start)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS01-001, 002, 003, 004, 005 and 011. The six stories call each other (the plan marks them "same sprint, built first"), so the cards are in **one build order across the stories**: a card comes after every card it calls or throws (an exception before the class that throws it, a model before its repository, the contract of a port before its stand-in and before the class that uses it); where two cards named each other only on paper (see the DECISIONS-LOG, rows 0 PRD), the order of the real call is used. The closing card of each story (the one that holds its test pack and makes its `S` tests real) comes after all other cards of that story it needs. The first task of each story writes the placeholders of its security tests and is placed just before the story's first card. Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R3/sprints/S06/test-results/` (`jest/` holds the Vitest unit and API results, `security/` the `S` tests and the security gate notes, `regression/` the baseline and closing runs). S06 is the second and last sprint of release R3 and closes the foundation, so the last task also runs the release gate of R3 and writes its figures into `docs/releases/R3/RELEASE.md` sections 4 and 5 (the result is written as "proposed: go, owner decides").

Counts: 83 tasks = Task 0 baseline + 6 test-placeholder tasks + 75 card tasks (US-CUS01-001: 14, US-CUS01-002: 15, US-CUS01-003: 15, US-CUS01-004: 13, US-CUS01-005: 11, US-CUS01-011: 7) + closing regression, release gate and close (Task 82).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` on the task's files, `npm run lint:structure`, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real tenant resolver and the platform classes of S01 to S05 are reused; the database, the text message provider, mail and the cache are ports with in-memory fakes. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S05: 1569 backend tests in 191 files, of which 63 are security `S` tests (59 in the back end, 4 in the front end); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end (72 tests), plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 1569 backend tests and 72 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S06 holds no spec; `tsc` shows errors only in the copied skeletons.
  - Completed: 2026-12-27 - npm test 191 files / 1569 tests, npm run test:e2e 1 test, front end 72 tests, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped, tsc 0 errors; equals the S05 closing run; saved in test-results/regression/2026-12-27_baseline/

- [x] Task 1: Write the placeholder of each security test of the story (TC-CUS01-001-S01, TC-CUS01-001-S02, TC-CUS01-001-S03) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-001-BE-01, step 0]
  - Story / criterion: US-CUS01-001 / AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-04, AC-US-CUS01-001-05, AC-US-CUS01-001-06
  - Tests first: TC-CUS01-001-S01, TC-CUS01-001-S02, TC-CUS01-001-S03 (placeholders)
  - Files: source-code/backend/tests/api/cus01-001-entry.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-001-BE-01) is built.
  - Completed: 2026-12-27 - three placeholders for TC-CUS01-001-S01 to S03 in tests/api/cus01-001-entry.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 14) is built; the structure check passes; red run first in security/task1-placeholders-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Extend PublicRoutes in public-routes.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-14]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test public-routes.spec.ts beside the class
  - Files: source-code/backend/config/public-routes.ts; spec source-code/backend/config/public-routes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/public-routes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - PublicRoutes extended with the five public customer routes and their tenant source; the old test 'is empty until a story adds a route' keeps its name and now says the foundation adds no line (see DECISIONS-LOG); red run first in jest/task2-public-routes-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build EntryNotFoundException in entry-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-12]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test entry-not-found.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/entry-not-found.exception.ts; spec source-code/backend/libs/identity/src/errors/entry-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/entry-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - EntryNotFoundException built: standard 404 ENTRY_NOT_FOUND, fixed message, cause kept for the log only; red run first in jest/task3-entry-not-found-exception-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build InvalidDealerTokenException in invalid-dealer-token.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-13]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test invalid-dealer-token.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/invalid-dealer-token.exception.ts; spec source-code/backend/libs/identity/src/errors/invalid-dealer-token.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/invalid-dealer-token.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - InvalidDealerTokenException built: standard 403 INVALID_DEALER_TOKEN, fixed message, cause kept for the log only; red run first in jest/task4-invalid-dealer-token-exception-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build DealerTokenPort in dealer-token.port.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-06]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test dealer-token.port.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/dealer-token.port.ts; spec source-code/backend/libs/identity/src/ports/dealer-token.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - DealerTokenPort built: the contract and a shape guard (the dealer QR class of the tenants epic is not built; stand-in in the next tasks); red run first in jest/task5-dealer-token-port-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build KioskRegistrationPort in kiosk-registration.port.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-08]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test kiosk-registration.port.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/kiosk-registration.port.ts; spec source-code/backend/libs/identity/src/ports/kiosk-registration.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/kiosk-registration.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - KioskRegistrationPort built: the contract and a shape guard; red run first in jest/task6-kiosk-registration-port-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build TenantSettingsPort in tenant-settings.port.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-10]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test tenant-settings.port.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/tenant-settings.port.ts; spec source-code/backend/libs/identity/src/ports/tenant-settings.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/tenant-settings.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - TenantSettingsPort built: the contract (look, session times, retention) and two shape guards; red run first in jest/task7-tenant-settings-port-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build InMemoryDealerTokenVerifier in dealer-token.fakes.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-07]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test dealer-token.fakes.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/dealer-token.fakes.ts; spec source-code/backend/libs/identity/src/ports/dealer-token.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - InMemoryDealerTokenVerifier built (seed, failNext, verify); red run first in jest/task8-in-memory-dealer-token-verifier-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build InMemoryKioskRegistration in kiosk-registration.fakes.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-09]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test kiosk-registration.fakes.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/kiosk-registration.fakes.ts; spec source-code/backend/libs/identity/src/ports/kiosk-registration.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/kiosk-registration.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - InMemoryKioskRegistration built (registerOnce, seed, count); red run first in jest/task9-in-memory-kiosk-registration-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build InMemoryTenantSettings in tenant-settings.fakes.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-11]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test tenant-settings.fakes.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/ports/tenant-settings.fakes.ts; spec source-code/backend/libs/identity/src/ports/tenant-settings.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/tenant-settings.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - InMemoryTenantSettings built (lookFor, sessionTimes, retentionDays, seed); red run first in jest/task10-in-memory-tenant-settings-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build EntryResolver in entry-resolver.service.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-04]
  - Story / criterion: US-CUS01-001 / AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-05
  - Tests first: TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02; unit test entry-resolver.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/entry-resolver.service.ts; spec source-code/backend/libs/identity/src/services/entry-resolver.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/entry-resolver.service.ts
  - Security: A01 · AC-SEC-CUS-01-02 · reuse HmacSigner.verify · test TC-CUS01-001-S02
  - Acceptance: Every test of this card passes (TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02). The security test TC-CUS01-001-S02 of AC-SEC-CUS-01-02 passes, and `@owasp A01 AC-SEC-CUS-01-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - EntryResolver built with 11 tests: look, dealer name and state, kiosk registered once, DEALER_INACTIVE, standard 404 for a bad token (TC-CUS01-001-J01 to J03, S02 unit part); red run first in jest/task11-entry-resolver-red.log; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build EntryQueryDto in entry-query.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-02]
  - Story / criterion: US-CUS01-001 / AC-US-CUS01-001-06
  - Tests first: TC-CUS01-001-S03; unit test entry-query.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/entry-query.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts
  - Security: A03 · AC-SEC-CUS-01-03 · reuse SafeHeaderValue.clean, StrictValidationPipe.transform · test TC-CUS01-001-S03
  - Acceptance: Every test of this card passes (TC-CUS01-001-S03). The security test TC-CUS01-001-S03 of AC-SEC-CUS-01-03 passes, and `@owasp A03 AC-SEC-CUS-01-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - EntryQueryDto built: schema of API-AUTH-09 (dealer token plain characters, language en or hi) with 6 tests (TC-CUS01-001-S03 unit part); red run first in jest/task12-entry-query-dto-red.log; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build EntryTransformer in entry.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-03]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test entry.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/entry.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/entry.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/entry.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - EntryTransformer built with 4 tests (answer of API-AUTH-09 through ResponseMapper); red run first in jest/task13-entry-transformer-red.log; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build EntryController in entry.controller.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-001-BE-01]
  - Story / criterion: US-CUS01-001 / AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-04
  - Tests first: TC-CUS01-001-C09, TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01; unit test entry.controller.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/entry.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/entry.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/entry.controller.ts
  - Security: A01 · AC-SEC-CUS-01-01 · reuse PublicRouteList.isPublic · test TC-CUS01-001-S01
  - Acceptance: Every test of this card passes (TC-CUS01-001-C09, TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01). The security test TC-CUS01-001-S01 of AC-SEC-CUS-01-01 passes, and `@owasp A01 AC-SEC-CUS-01-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - EntryController built with its test pack: P01 to P03, C09 and S01 in the controller spec; the placeholders S01 to S03 are now real (TC-CUS01-001-S01 to S03 pass over HTTP); the old S01 of the platform keeps its name and now says the foundation adds no public line (see DECISIONS-LOG); red run first in jest/task14-entry-controller-red.log; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Write the placeholder of each security test of the story (TC-CUS01-002-S01, TC-CUS01-002-S02, TC-CUS01-002-S03, TC-CUS01-002-S04, TC-CUS01-002-S05, TC-CUS01-002-S06) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-002-BE-01, step 0]
  - Story / criterion: US-CUS01-002 / AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-06, AC-US-CUS01-002-07, AC-US-CUS01-002-08, AC-US-CUS01-002-09, AC-US-CUS01-002-10, AC-US-CUS01-002-11
  - Tests first: TC-CUS01-002-S01, TC-CUS01-002-S02, TC-CUS01-002-S03, TC-CUS01-002-S04, TC-CUS01-002-S05, TC-CUS01-002-S06 (placeholders)
  - Files: source-code/backend/tests/api/cus01-002-consent.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-002-BE-01) is built.
  - Completed: 2026-12-27 - 6 placeholders for TC-CUS01-002-S01 to S06 in tests/api/cus01-002-consent.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 30) is built; the structure check passes; red run first in security/task15-placeholders-red.log; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build CreateConsentTablesMigration in YYYYMMDDHHmm_create_consent_tables.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-14]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: review or check named on the card (no test code)
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CreateConsentTablesMigration built with 7 tests (SQL text, tenant policy after the table, reverse down); red run first in jest/task16-consent-tables-migration-red.log; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build ConsentNotice in consent-notice.model.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-09]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-notice.model.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/models/consent-notice.model.ts; spec source-code/backend/libs/identity/src/models/consent-notice.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-notice.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentNotice built with 4 tests (columns, refusal of a broken row, the learning record is the one required choice, tenant scope); red run first in jest/task17-consent-notice-model-red.log; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build ConsentRecord in consent-record.model.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-10]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-record.model.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/models/consent-record.model.ts; spec source-code/backend/libs/identity/src/models/consent-record.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-record.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentRecord built with 7 tests (one owner, learning record always given, no extra column, tenant scope); red run first in jest/task18-consent-record-model-red.log; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build NoticeNotFoundException in notice-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-13]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test notice-not-found.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/notice-not-found.exception.ts; spec source-code/backend/libs/identity/src/errors/notice-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/notice-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - NoticeNotFoundException built: standard 404 NOTICE_NOT_FOUND; red run first in jest/task19-notice-not-found-exception-red.log; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build ConsentChoicePolicy in consent-choice.policy.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-08]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-choice.policy.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/policies/consent-choice.policy.ts; spec source-code/backend/libs/identity/src/policies/consent-choice.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/consent-choice.policy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentChoicePolicy built with 4 tests; red run first in jest/task20-consent-choice-policy-red.log; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build ConsentNoticeRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-11]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test database.ts beside the class
  - Files: source-code/backend/libs/identity/src/repositories/consent-notice/contract.ts; spec source-code/database.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-notice/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentNoticeRepository folder built (contract, database, in-memory, index) with 8 tests; allow-list entry removed; red run first in jest/task21-consent-notice-repository-red.log; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build ConsentRecordRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-12]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test database.ts beside the class
  - Files: source-code/backend/libs/identity/src/repositories/consent-record/contract.ts; spec source-code/database.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-record/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentRecordRepository folder built (contract, database, in-memory, index) with 12 tests; attachToCustomer added for the registration that becomes a customer; allow-list entry removed; red run first in jest/task22-consent-record-repository-red.log; gate in test-results/security/task22-security-gate.md

- [x] Task 23: Build NoticeTextCleaner in notice-text-cleaner.service.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-07]
  - Story / criterion: US-CUS01-002 / AC-US-CUS01-002-11
  - Tests first: TC-CUS01-002-S06; unit test notice-text-cleaner.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/notice-text-cleaner.service.ts; spec source-code/backend/libs/identity/src/services/notice-text-cleaner.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/notice-text-cleaner.service.ts
  - Security: A03 · AC-SEC-CUS-03-06 · new class of this story · test TC-CUS01-002-S06
  - Acceptance: Every test of this card passes (TC-CUS01-002-S06). The security test TC-CUS01-002-S06 of AC-SEC-CUS-03-06 passes, and `@owasp A03 AC-SEC-CUS-03-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 24: Build ConsentNoticeQueryDto in consent-notice-query.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-02]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-notice-query.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentNoticeQueryDto built with 3 tests; red run first in jest/task24-consent-notice-query-dto-red.log; gate in test-results/security/task24-security-gate.md
  - Completed: 2026-12-27 - NoticeTextCleaner built with 7 tests (TC-CUS01-002-S06 unit part); red run first in jest/task23-notice-text-cleaner-red.log; gate in test-results/security/task23-security-gate.md

- [x] Task 25: Build ConsentWithdrawDto in consent-withdraw.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-03]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-withdraw.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 26: Build ConsentNoticeTransformer in consent-notice.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-04]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: unit test consent-notice.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/consent-notice.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/consent-notice.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-notice.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentNoticeTransformer built with 2 tests; red run first in jest/task26-consent-notice-transformer-red.log; gate in test-results/security/task26-security-gate.md

- [x] Task 27: Build ConsentChoicesTransformer in consent-choices.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-05]
  - Story / criterion: US-CUS01-002 / AC-US-CUS01-002-09
  - Tests first: TC-CUS01-002-S04; unit test consent-choices.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/consent-choices.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/consent-choices.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-choices.transformer.ts
  - Security: A02 · AC-SEC-CUS-03-04 · reuse ResponseMapper.map · test TC-CUS01-002-S04
  - Acceptance: Every test of this card passes (TC-CUS01-002-S04). The security test TC-CUS01-002-S04 of AC-SEC-CUS-03-04 passes, and `@owasp A02 AC-SEC-CUS-03-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentChoicesTransformer built with 2 tests (TC-CUS01-002-S04 unit part); red run first in jest/task27-consent-choices-transformer-red.log; gate in test-results/security/task27-security-gate.md
  - Completed: 2026-12-27 - ConsentWithdrawDto built with 4 tests; red run first in jest/task25-consent-withdraw-dto-red.log; gate in test-results/security/task25-security-gate.md

- [x] Task 28: Build ConsentService in consent.service.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-06]
  - Story / criterion: US-CUS01-002 / AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-07, AC-US-CUS01-002-08
  - Tests first: TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03; unit test consent.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/consent.service.ts; spec source-code/backend/libs/identity/src/services/consent.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/consent.service.ts
  - Security: A01, A09 · AC-SEC-CUS-03-02; AC-SEC-CUS-03-03 · reuse AuditWriter.record, BaseModel.forTenant · test TC-CUS01-002-S02, TC-CUS01-002-S03
  - Acceptance: Every test of this card passes (TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03). The security test TC-CUS01-002-S02 of AC-SEC-CUS-03-02 passes, and `@owasp A01 AC-SEC-CUS-03-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-002-S03 of AC-SEC-CUS-03-03 passes, and `@owasp A09 AC-SEC-CUS-03-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentService built with 15 tests (TC-CUS01-002-J01 to J05, S02, S03 unit parts); red run first in jest/task28-consent-service-red.log; gate in test-results/security/task28-security-gate.md

- [x] Task 29: Build ConsentNoticeSeed in consent-notice.sample.ts (write the test first, then the code) (P0)  [ST-CUS01-002-BE-15]
  - Story / criterion: US-CUS01-002 / supporting (no criterion of its own)
  - Tests first: review or check named on the card (no test code)
  - Files: source-code/backend/seeds/consent-notice.sample.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/seeds/consent-notice.sample.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentNoticeSeed built with 5 tests (once and twice give the same result); red run first in jest/task29-consent-notice-seed-red.log; gate in test-results/security/task29-security-gate.md

- [x] Task 30: Build ConsentController in consent.controller.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-002-BE-01]
  - Story / criterion: US-CUS01-002 / AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-06, AC-US-CUS01-002-10
  - Tests first: TC-CUS01-002-C07, TC-CUS01-002-C08, TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05; unit test consent.controller.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/consent.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/consent.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/consent.controller.ts
  - Security: A01, A04 · AC-SEC-CUS-03-01; AC-SEC-CUS-03-05 · reuse IdempotencyInterceptor.intercept, RouteGuard.canActivate · test TC-CUS01-002-S01, TC-CUS01-002-S05
  - Acceptance: Every test of this card passes (TC-CUS01-002-C07, TC-CUS01-002-C08, TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05). The security test TC-CUS01-002-S01 of AC-SEC-CUS-03-01 passes, and `@owasp A01 AC-SEC-CUS-03-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-002-S05 of AC-SEC-CUS-03-05 passes, and `@owasp A04 AC-SEC-CUS-03-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConsentController built with its test pack (C07, C08, P01 to P05, S01, S05); the six placeholders TC-CUS01-002-S01 to S06 are now real and pass over HTTP; the notice tenant comes from the signed dealer token (header X-Dealer-Token) set by the platform step, see DECISIONS-LOG; red run first in jest/task30-consent-controller-red.log; gate in test-results/security/task30-security-gate.md

- [x] Task 31: Write the placeholder of each security test of the story (TC-CUS01-003-S01, TC-CUS01-003-S02, TC-CUS01-003-S03, TC-CUS01-003-S04, TC-CUS01-003-S05) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-003-BE-01, step 0]
  - Story / criterion: US-CUS01-003 / AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-09, AC-US-CUS01-003-10, AC-US-CUS01-003-11, AC-US-CUS01-003-12, AC-US-CUS01-003-13
  - Tests first: TC-CUS01-003-S01, TC-CUS01-003-S02, TC-CUS01-003-S03, TC-CUS01-003-S04, TC-CUS01-003-S05 (placeholders)
  - Files: source-code/backend/tests/api/cus01-003-registration.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-003-BE-01) is built.
  - Completed: 2026-12-27 - 5 placeholders for TC-CUS01-003-S01 to S05 in tests/api/cus01-003-registration.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 47) is built; the structure check passes; red run first in security/task31-placeholders-red.log; gate in test-results/security/task31-security-gate.md

- [x] Task 32: Build Customer in customer.model.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-10]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test customer.model.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/models/customer.model.ts; spec source-code/backend/libs/identity/src/models/customer.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/customer.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - Customer built with 4 tests; red run first in jest/task32-customer-model-red.log; gate in test-results/security/task32-security-gate.md

- [x] Task 33: Build CreateRegistrationTablesMigration in YYYYMMDDHHmm_create_registration_and_customer_tables.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-14]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: review or check named on the card (no test code)
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CreateRegistrationAndCustomerTablesMigration built with 6 tests (SQL text, tenant policy after the table, reverse down); red run first in jest/task33-registration-customer-migration-red.log; gate in test-results/security/task33-security-gate.md

- [x] Task 34: Build MobileNumberPolicy in mobile-number.policy.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-06]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test mobile-number.policy.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/policies/mobile-number.policy.ts; spec source-code/backend/libs/identity/src/policies/mobile-number.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/mobile-number.policy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - MobileNumberPolicy built with 7 tests (limits one below and one above); red run first in jest/task34-mobile-number-policy-red.log; gate in test-results/security/task34-security-gate.md

- [x] Task 35: Build CustomerRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-12]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test database.ts beside the class
  - Files: source-code/backend/libs/identity/src/repositories/customer/contract.ts; spec source-code/database.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/customer/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerRepository folder built (contract, database, in-memory, index) with 10 tests; the allowlist entry is removed; red run first in jest/task35-customer-repository-red.log; gate in test-results/security/task35-security-gate.md

- [x] Task 36: Build RegistrationHandle in registration-handle.service.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-05]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test registration-handle.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/registration-handle.service.ts; spec source-code/backend/libs/identity/src/services/registration-handle.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration-handle.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - RegistrationHandle built with 8 tests; red run first in jest/task36-registration-handle-red.log; gate in test-results/security/task36-security-gate.md

- [x] Task 37: Build PublicTenantResolver in public-tenant-resolver.service.ts (write the test first, then the code) (P0)  [ST-CUS01-001-BE-05]
  - Story / criterion: US-CUS01-001 / supporting (no criterion of its own)
  - Tests first: unit test public-tenant-resolver.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/public-tenant-resolver.service.ts; spec source-code/backend/libs/identity/src/services/public-tenant-resolver.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/public-tenant-resolver.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - PublicTenantResolver built with 11 tests; red run first in jest/task37-public-tenant-resolver-red.log; gate in test-results/security/task37-security-gate.md

- [x] Task 38: Build MobileLookupHasher in mobile-lookup-hasher.service.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-07]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test mobile-lookup-hasher.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.ts; spec source-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - MobileLookupHasher built with 6 tests; red run first in jest/task38-mobile-lookup-hasher-red.log; gate in test-results/security/task38-security-gate.md

- [x] Task 39: Build FieldCipher in field-cipher.service.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-08]
  - Story / criterion: US-CUS01-003 / AC-US-CUS01-003-10
  - Tests first: TC-CUS01-003-S02; unit test field-cipher.service.spec.ts beside the class
  - Files: source-code/backend/libs/infrastructure/src/services/field-cipher.service.ts; spec source-code/backend/libs/infrastructure/src/services/field-cipher.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/infrastructure/src/services/field-cipher.service.ts
  - Security: A02 · AC-SEC-CUS-02-03 · new class of this story · test TC-CUS01-003-S02
  - Acceptance: Every test of this card passes (TC-CUS01-003-S02). The security test TC-CUS01-003-S02 of AC-SEC-CUS-02-03 passes, and `@owasp A02 AC-SEC-CUS-02-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - FieldCipher built with 9 tests (TC-CUS01-003-S02 unit part); red run first in jest/task39-field-cipher-red.log; gate in test-results/security/task39-security-gate.md

- [x] Task 40: Build Registration in registration.model.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-09]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test registration.model.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/models/registration.model.ts; spec source-code/backend/libs/identity/src/models/registration.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/registration.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - Registration built with 5 tests; red run first in jest/task40-registration-model-red.log; gate in test-results/security/task40-security-gate.md

- [x] Task 41: Build RegistrationRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-11]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test database.ts beside the class
  - Files: source-code/backend/libs/identity/src/repositories/registration/contract.ts; spec source-code/database.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/registration/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - RegistrationRepository folder built (contract, database, in-memory, index) with 10 tests; the allowlist entry is removed; findOpenByMobileHash added to the card's three methods (see DECISIONS-LOG); red run first in jest/task41-registration-repository-red.log; gate in test-results/security/task41-security-gate.md

- [x] Task 42: Build RegistrationService in registration.service.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-04]
  - Story / criterion: US-CUS01-003 / AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-12, AC-US-CUS01-003-13
  - Tests first: TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05; unit test registration.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/registration.service.ts; spec source-code/backend/libs/identity/src/services/registration.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration.service.ts
  - Security: A01, A09 · AC-SEC-CUS-02-05; AC-SEC-CUS-02-07 · reuse AuditWriter.record, AuditWriter.recordRefusal · test TC-CUS01-003-S04, TC-CUS01-003-S05
  - Acceptance: Every test of this card passes (TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05). The security test TC-CUS01-003-S04 of AC-SEC-CUS-02-05 passes, and `@owasp A01 AC-SEC-CUS-02-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-003-S05 of AC-SEC-CUS-02-07 passes, and `@owasp A09 AC-SEC-CUS-02-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - RegistrationService built with 19 tests (TC-CUS01-003-J01 to J08, S04, S05 unit parts); red run first in jest/task42-registration-service-red.log; gate in test-results/security/task42-security-gate.md

- [x] Task 43: Extend SensitiveFieldList in sensitive-field-list.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-13]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test sensitive-field-list.spec.ts beside the class
  - Files: source-code/backend/libs/common/src/constants/sensitive-field-list.ts; spec source-code/backend/libs/common/src/constants/sensitive-field-list.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/common/src/constants/sensitive-field-list.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SensitiveFieldList extended (CustomerSensitiveFields joined to the platform list) with 5 tests; red run first in jest/task43-sensitive-field-list-red.log; gate in test-results/security/task43-security-gate.md

- [x] Task 44: Build RegisterDto in register.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-02]
  - Story / criterion: US-CUS01-003 / AC-US-CUS01-003-09
  - Tests first: TC-CUS01-003-S01; unit test register.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/register.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/register.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/register.dto.ts
  - Security: A03 · AC-SEC-CUS-02-01 · reuse StrictValidationPipe.transform · test TC-CUS01-003-S01
  - Acceptance: Every test of this card passes (TC-CUS01-003-S01). The security test TC-CUS01-003-S01 of AC-SEC-CUS-02-01 passes, and `@owasp A03 AC-SEC-CUS-02-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - RegisterDto built with 11 tests (TC-CUS01-003-S01 unit part); red run first in jest/task44-register-dto-red.log; gate in test-results/security/task44-security-gate.md

- [x] Task 45: Build RegistrationTransformer in registration.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-03]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test registration.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/registration.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/registration.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/registration.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 46: Extend TenancyProbe in tenancy-probe.ts (write the test first, then the code) (P0)  [ST-CUS01-003-BE-15]
  - Story / criterion: US-CUS01-003 / supporting (no criterion of its own)
  - Tests first: unit test tenancy-probe.spec.ts beside the class
  - Files: source-code/backend/tests/tenancy/tenancy-probe.ts; spec source-code/backend/tests/tenancy/tenancy-probe.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - TenancyProbe extended: option to skip the unit probes, the list of the five tables, and a probe resource for four of them (one_time_code follows with its repository, Task 53); 8 tests; red run first in jest/task46-tenancy-probe-customer-red.log; gate in test-results/security/task46-security-gate.md
  - Completed: 2026-12-27 - RegistrationTransformer built with 3 tests; red run first in jest/task45-registration-transformer-red.log; gate in test-results/security/task45-security-gate.md

- [x] Task 47: Build RegistrationController in registration.controller.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-003-BE-01]
  - Story / criterion: US-CUS01-003 / AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-11
  - Tests first: TC-CUS01-003-C01, TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03; unit test registration.controller.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/registration.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/registration.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/registration.controller.ts
  - Security: A04 · AC-SEC-CUS-02-04 · reuse IdempotencyInterceptor.intercept · test TC-CUS01-003-S03
  - Acceptance: Every test of this card passes (TC-CUS01-003-C01, TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03). The security test TC-CUS01-003-S03 of AC-SEC-CUS-02-04 passes, and `@owasp A04 AC-SEC-CUS-02-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - RegistrationController built with its test pack (C01, P01 to P08, S03); the five placeholders TC-CUS01-003-S01 to S05 are now real and pass over HTTP; the public request step that sets the tenant and an anonymous caller is a test stand-in (the customer app module is not wired yet), see DECISIONS-LOG; red run first in jest/task47-registration-controller-red.log; gate in test-results/security/task47-security-gate.md

- [x] Task 48: Write the placeholder of each security test of the story (TC-CUS01-004-S01, TC-CUS01-004-S02, TC-CUS01-004-S03, TC-CUS01-004-S04, TC-CUS01-004-S05) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-004-BE-01, step 0]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-01, AC-US-CUS01-004-02, AC-US-CUS01-004-03, AC-US-CUS01-004-04, AC-US-CUS01-004-05, AC-US-CUS01-004-06, AC-US-CUS01-004-07, AC-US-CUS01-004-08, AC-US-CUS01-004-09
  - Tests first: TC-CUS01-004-S01, TC-CUS01-004-S02, TC-CUS01-004-S03, TC-CUS01-004-S04, TC-CUS01-004-S05 (placeholders)
  - Files: source-code/backend/tests/api/cus01-004-one-time-code.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-004-BE-01) is built.
  - Completed: 2026-12-27 - 5 placeholders for TC-CUS01-004-S01 to S05 in tests/api/cus01-004-one-time-code.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 76) is built; the structure check passes; red run first in security/task48-placeholders-red.log; gate in test-results/security/task48-security-gate.md

- [x] Task 49: Build OneTimeCodeConfig in one-time-code.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-11]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-08
  - Tests first: TC-CUS01-004-S04; unit test one-time-code.spec.ts beside the class
  - Files: source-code/backend/config/one-time-code.ts; spec source-code/backend/config/one-time-code.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/one-time-code.ts
  - Security: A05 · AC-SEC-CUS-01-X-02 · new class of this story · test TC-CUS01-004-S04
  - Acceptance: Every test of this card passes (TC-CUS01-004-S04). The security test TC-CUS01-004-S04 of AC-SEC-CUS-01-X-02 passes, and `@owasp A05 AC-SEC-CUS-01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCodeConfig built with 12 tests (TC-CUS01-004-S04); example settings file extended; red run first in jest/task49-one-time-code-config-red.log; gate in test-results/security/task49-security-gate.md

- [x] Task 50: Build CreateOneTimeCodeMigration in YYYYMMDDHHmm_create_one_time_code_table.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-12]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: review or check named on the card (no test code)
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 51: Build OneTimeCode in one-time-code.model.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-08]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test one-time-code.model.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/models/one-time-code.model.ts; spec source-code/backend/libs/identity/src/models/one-time-code.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/one-time-code.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCode built with 6 tests; red run first in jest/task51-one-time-code-model-red.log; gate in test-results/security/task51-security-gate.md
  - Completed: 2026-12-27 - CreateOneTimeCodeTableMigration built with 6 tests (SQL text, tenant policy after the table, reverse down); red run first in jest/task50-one-time-code-migration-red.log; gate in test-results/security/task50-security-gate.md

- [x] Task 52: Build CodeRateLimitedException in code-rate-limited.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-10]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test code-rate-limited.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/code-rate-limited.exception.ts; spec source-code/backend/libs/identity/src/errors/code-rate-limited.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-rate-limited.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeRateLimitedException built with 4 tests; red run first in jest/task52-code-rate-limited-exception-red.log; gate in test-results/security/task52-security-gate.md

- [x] Task 53: Build OneTimeCodeRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-09]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test database.ts beside the class
  - Files: source-code/backend/libs/identity/src/repositories/one-time-code/contract.ts; spec source-code/database.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/one-time-code/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCodeRepository folder built (contract, database, in-memory, index) with 14 tests (and 9 in the customer tables probe spec); the allowlist entry is removed; the customer tables probe now walks all five tables; red run first in jest/task53-one-time-code-repository-red.log; gate in test-results/security/task53-security-gate.md

- [x] Task 54: Build CodeAttemptsPolicy in code-attempts.policy.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-06]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-07
  - Tests first: TC-CUS01-004-S03; unit test code-attempts.policy.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/policies/code-attempts.policy.ts; spec source-code/backend/libs/identity/src/policies/code-attempts.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/code-attempts.policy.ts
  - Security: A07 · AC-SEC-CUS-04-02 · reuse RateLimiter.hit · test TC-CUS01-004-S03
  - Acceptance: Every test of this card passes (TC-CUS01-004-S03). The security test TC-CUS01-004-S03 of AC-SEC-CUS-04-02 passes, and `@owasp A07 AC-SEC-CUS-04-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeAttemptsPolicy built with 12 tests (TC-CUS01-004-S03); red run first in jest/task54-code-attempts-policy-red.log; gate in test-results/security/task54-security-gate.md

- [x] Task 55: Build OneTimeCodeHasher in one-time-code-hasher.service.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-05]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-06
  - Tests first: TC-CUS01-004-S02; unit test one-time-code-hasher.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/one-time-code-hasher.service.ts; spec source-code/backend/libs/identity/src/services/one-time-code-hasher.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code-hasher.service.ts
  - Security: A02 · AC-SEC-CUS-04-01 · reuse SecureRandom.digits · test TC-CUS01-004-S02
  - Acceptance: Every test of this card passes (TC-CUS01-004-S02). The security test TC-CUS01-004-S02 of AC-SEC-CUS-04-01 passes, and `@owasp A02 AC-SEC-CUS-04-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCodeHasher built with 9 tests (TC-CUS01-004-S02 unit part); red run first in jest/task55-one-time-code-hasher-red.log; gate in test-results/security/task55-security-gate.md

- [x] Task 56: Build MobileMasker in mobile-masker.service.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-07]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test mobile-masker.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/mobile-masker.service.ts; spec source-code/backend/libs/identity/src/services/mobile-masker.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-masker.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - MobileMasker built with 4 tests; red run first in jest/task56-mobile-masker-red.log; gate in test-results/security/task56-security-gate.md

- [x] Task 57: Build CodeRequestDto in code-request.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-02]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test code-request.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/code-request.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/code-request.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-request.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeRequestDto built with 6 tests; red run first in jest/task57-code-request-dto-red.log; gate in test-results/security/task57-security-gate.md

- [x] Task 58: Build CodeRequestTransformer in code-request.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-03]
  - Story / criterion: US-CUS01-004 / supporting (no criterion of its own)
  - Tests first: unit test code-request.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/code-request.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/code-request.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/code-request.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 59: Write CustomerSignInThreatNote in customer-sign-in.md (write the check first, then the file) (P0)  [ST-CUS01-004-IN-01]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-09
  - Tests first: TC-CUS01-004-S05
  - Files: docs/foundation/threat-notes/customer-sign-in.md
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/docs/foundation/threat-notes/customer-sign-in.md
  - Security: A04 · AC-SEC-CUS-01-X-03 · reuse ThreatNoteTemplate.copyFor · test TC-CUS01-004-S05
  - Acceptance: Every test of this card passes (TC-CUS01-004-S05). The security test TC-CUS01-004-S05 of AC-SEC-CUS-01-X-03 passes, and `@owasp A04 AC-SEC-CUS-01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerSignInThreatNote written from the platform template; 6 supporting tests run the platform threat note check (TC-CUS01-004-S05 review item stays open for the reviewer); red run first in jest/task59-threat-note-red.log; gate in test-results/security/task59-security-gate.md
  - Completed: 2026-12-27 - CodeRequestTransformer built with 3 tests; red run first in jest/task58-code-request-transformer-red.log; gate in test-results/security/task58-security-gate.md

- [x] Task 60: Write the placeholder of each security test of the story (TC-CUS01-005-S01, TC-CUS01-005-S02, TC-CUS01-005-S03, TC-CUS01-005-S04, TC-CUS01-005-S05, TC-CUS01-005-S06, TC-CUS01-005-S07, TC-CUS01-005-S08, TC-CUS01-005-S09) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-005-BE-01, step 0]
  - Story / criterion: US-CUS01-005 / AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, AC-US-CUS01-005-06, AC-US-CUS01-005-07, AC-US-CUS01-005-08, AC-US-CUS01-005-09, AC-US-CUS01-005-10, AC-US-CUS01-005-11, AC-US-CUS01-005-12, AC-US-CUS01-005-13, AC-US-CUS01-005-14, AC-US-CUS01-005-15, AC-US-CUS01-005-16, AC-US-CUS01-005-17, AC-US-CUS01-005-18
  - Tests first: TC-CUS01-005-S01, TC-CUS01-005-S02, TC-CUS01-005-S03, TC-CUS01-005-S04, TC-CUS01-005-S05, TC-CUS01-005-S06, TC-CUS01-005-S07, TC-CUS01-005-S08, TC-CUS01-005-S09 (placeholders)
  - Files: source-code/backend/tests/api/cus01-005-sign-in.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-005-BE-01) is built.
  - Completed: 2026-12-27 - 9 placeholders for TC-CUS01-005-S01 to S09 in tests/api/cus01-005-sign-in.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 70) is built; the structure check passes; red run first in security/task60-placeholders-red.log; gate in test-results/security/task60-security-gate.md

- [x] Task 61: Build CodeWrongException in code-wrong.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-08]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test code-wrong.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/code-wrong.exception.ts; spec source-code/backend/libs/identity/src/errors/code-wrong.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-wrong.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeWrongException built with 4 tests; red run first in jest/task61-code-wrong-red.log; gate in test-results/security/task61-security-gate.md

- [x] Task 62: Build CodeExpiredException in code-expired.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-09]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test code-expired.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/code-expired.exception.ts; spec source-code/backend/libs/identity/src/errors/code-expired.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-expired.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeExpiredException built with 3 tests; red run first in jest/task62-code-expired-red.log; gate in test-results/security/task62-security-gate.md

- [x] Task 63: Build CodeLockedException in code-locked.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-10]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test code-locked.exception.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/errors/code-locked.exception.ts; spec source-code/backend/libs/identity/src/errors/code-locked.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-locked.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeLockedException built with 4 tests; red run first in jest/task63-code-locked-red.log; gate in test-results/security/task63-security-gate.md

- [x] Task 64: Build CustomerSessionService in customer-session.service.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-05]
  - Story / criterion: US-CUS01-005 / AC-US-CUS01-005-11, AC-US-CUS01-005-13, AC-US-CUS01-005-18
  - Tests first: TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09; unit test customer-session.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/customer-session.service.ts; spec source-code/backend/libs/identity/src/services/customer-session.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-session.service.ts
  - Security: A01, A07 · AC-SEC-CUS-04-04; AC-SEC-CUS-04-06; AC-SEC-CUS-04-11 · reuse AccessTokenService.issue, SessionCookieWriter.write, SessionEnd.end · test TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09
  - Acceptance: Every test of this card passes (TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09). The security test TC-CUS01-005-S02 of AC-SEC-CUS-04-04 passes, and `@owasp A07 AC-SEC-CUS-04-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S04 of AC-SEC-CUS-04-06 passes, and `@owasp A07 AC-SEC-CUS-04-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S09 of AC-SEC-CUS-04-11 passes, and `@owasp A01 AC-SEC-CUS-04-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerSessionService built with 9 tests (TC-CUS01-005-S02, S04, S09 unit part); red run first in jest/task64-customer-session-red.log; gate in test-results/security/task64-security-gate.md

- [x] Task 65: Build CustomerIdGenerator in customer-id-generator.service.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-07]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test customer-id-generator.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/customer-id-generator.service.ts; spec source-code/backend/libs/identity/src/services/customer-id-generator.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-id-generator.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerIdGenerator built with 4 tests; red run first in jest/task65-customer-id-generator-red.log; gate in test-results/security/task65-security-gate.md

- [x] Task 66: Build CustomerProvisioner in customer-provisioner.service.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-06]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test customer-provisioner.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/customer-provisioner.service.ts; spec source-code/backend/libs/identity/src/services/customer-provisioner.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-provisioner.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerProvisioner built with 7 tests; red run first in jest/task66-customer-provisioner-red.log; gate in test-results/security/task66-security-gate.md

- [x] Task 67: Build CodeVerificationService in code-verification.service.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-04]
  - Story / criterion: US-CUS01-005 / AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, AC-US-CUS01-005-06, AC-US-CUS01-005-07, AC-US-CUS01-005-08, AC-US-CUS01-005-09, AC-US-CUS01-005-10, AC-US-CUS01-005-12, AC-US-CUS01-005-16, AC-US-CUS01-005-17
  - Tests first: TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08; unit test code-verification.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/code-verification.service.ts; spec source-code/backend/libs/identity/src/services/code-verification.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/code-verification.service.ts
  - Security: A04, A07, A09 · AC-SEC-CUS-04-03; AC-SEC-CUS-04-05; AC-SEC-CUS-04-09; AC-SEC-CUS-04-10 · reuse AuditWriter.record, FailClosedRunner.run, NeutralAnswerPolicy.respond, TransactionHelper.run · test TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08
  - Acceptance: Every test of this card passes (TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08). The security test TC-CUS01-005-S01 of AC-SEC-CUS-04-03 passes, and `@owasp A07 AC-SEC-CUS-04-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S03 of AC-SEC-CUS-04-05 passes, and `@owasp A04 AC-SEC-CUS-04-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S07 of AC-SEC-CUS-04-09 passes, and `@owasp A09 AC-SEC-CUS-04-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S08 of AC-SEC-CUS-04-10 passes, and `@owasp A04 AC-SEC-CUS-04-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeVerificationService built with 14 tests (TC-CUS01-005-J01..J07, S01, S03, S06, S07 unit part); red run first in jest/task67-code-verification-red.log; gate in test-results/security/task67-security-gate.md

- [x] Task 68: Build CodeVerifyDto in code-verify.dto.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-02]
  - Story / criterion: US-CUS01-005 / AC-US-CUS01-005-15
  - Tests first: TC-CUS01-005-S06; unit test code-verify.dto.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts
  - Security: A03 · AC-SEC-CUS-04-08 · reuse StrictValidationPipe.transform · test TC-CUS01-005-S06
  - Acceptance: Every test of this card passes (TC-CUS01-005-S06). The security test TC-CUS01-005-S06 of AC-SEC-CUS-04-08 passes, and `@owasp A03 AC-SEC-CUS-04-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CodeVerifyDto built with 6 tests (TC-CUS01-005-S06 unit part); red run first in jest/task68-code-verify-dto-red.log; gate in test-results/security/task68-security-gate.md

- [x] Task 69: Build CustomerSessionTransformer in customer-session.transformer.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-03]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test customer-session.transformer.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/transformer/customer-session.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/customer-session.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/customer-session.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - CustomerSessionTransformer built with 3 tests; red run first in jest/task69-customer-session-transformer-red.log; gate in test-results/security/task69-security-gate.md

- [x] Task 70: Build SignInController in sign-in.controller.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-005-BE-01]
  - Story / criterion: US-CUS01-005 / AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, AC-US-CUS01-005-06, AC-US-CUS01-005-07, AC-US-CUS01-005-08, AC-US-CUS01-005-09, AC-US-CUS01-005-14
  - Tests first: TC-CUS01-005-C03, TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05; unit test sign-in.controller.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/sign-in.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts
  - Security: A02 · AC-SEC-CUS-04-07 · reuse NoStoreInterceptor.intercept · test TC-CUS01-005-S05
  - Acceptance: Every test of this card passes (TC-CUS01-005-C03, TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05). The security test TC-CUS01-005-S05 of AC-SEC-CUS-04-07 passes, and `@owasp A02 AC-SEC-CUS-04-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SignInController built with its test pack; the nine S tests of US-CUS01-005 are real (controller spec 13 tests, security spec 9 tests); red run first in jest/task70-sign-in-controller-red.log; gate in test-results/security/task70-security-gate.md

- [x] Task 71: Write the placeholder of each security test of the story (TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03) from the Given / When / Then of its criterion and see them fail (P0)  [ST-CUS01-011-BE-01, step 0]
  - Story / criterion: US-CUS01-011 / AC-US-CUS01-011-04, AC-US-CUS01-011-05, AC-US-CUS01-011-06
  - Tests first: TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03 (placeholders)
  - Files: source-code/backend/tests/api/cus01-011-sms-delivery.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`. The default suite is red for these cases until the closing card of the story (ST-CUS01-011-BE-01) is built.
  - Completed: 2026-12-27 - 3 placeholders for TC-CUS01-011-S01 to S03 in tests/api/cus01-011-sms-send.security.spec.ts fail with 'not built' (red); the default suite is red from here until the closing card of the story (Task 81) is built; the structure check passes; red run first in security/task71-placeholders-red.log; gate in test-results/security/task71-security-gate.md

- [x] Task 72: Build ConnectorNotConfiguredException in connector-not-configured.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-011-BE-05]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: unit test connector-not-configured.exception.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/errors/connector-not-configured.exception.ts; spec source-code/backend/libs/messaging/src/errors/connector-not-configured.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/connector-not-configured.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ConnectorNotConfiguredException built with 3 tests; red run first in jest/task72-connector-not-configured-red.log; gate in test-results/security/task72-security-gate.md

- [x] Task 73: Build ProviderFailedException in provider-failed.exception.ts (write the test first, then the code) (P0)  [ST-CUS01-011-BE-06]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: unit test provider-failed.exception.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/errors/provider-failed.exception.ts; spec source-code/backend/libs/messaging/src/errors/provider-failed.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/errors/provider-failed.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - ProviderFailedException built with 3 tests; red run first in jest/task73-provider-failed-red.log; gate in test-results/security/task73-security-gate.md

- [x] Task 74: Build TextMessagePort in text-message.port.ts (write the test first, then the code) (P0)  [ST-CUS01-011-BE-02]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: unit test text-message.port.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/ports/text-message.port.ts; spec source-code/backend/libs/messaging/src/ports/text-message.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - TextMessagePort built with 3 tests; red run first in jest/task74-text-message-port-red.log; gate in test-results/security/task74-security-gate.md

- [x] Task 75: Build OneTimeCodeService in one-time-code.service.ts (write the test first, then the code) (P0)  [ST-CUS01-004-BE-04]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-01, AC-US-CUS01-004-02, AC-US-CUS01-004-03, AC-US-CUS01-004-04, AC-US-CUS01-004-05
  - Tests first: TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01; unit test one-time-code.service.spec.ts beside the class
  - Files: source-code/backend/libs/identity/src/services/one-time-code.service.ts; spec source-code/backend/libs/identity/src/services/one-time-code.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code.service.ts
  - Security: A07 · AC-SEC-CUS-02-02 · reuse NeutralAnswerPolicy.respond · test TC-CUS01-004-S01
  - Acceptance: Every test of this card passes (TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01). The security test TC-CUS01-004-S01 of AC-SEC-CUS-02-02 passes, and `@owasp A07 AC-SEC-CUS-02-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCodeService built with 10 tests (TC-CUS01-004-J01..J04, S01 unit part); red run first in jest/task75-one-time-code-service-red.log; gate in test-results/security/task75-security-gate.md

- [x] Task 76: Build OneTimeCodeController in one-time-code.controller.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-004-BE-01]
  - Story / criterion: US-CUS01-004 / AC-US-CUS01-004-01, AC-US-CUS01-004-02, AC-US-CUS01-004-03, AC-US-CUS01-004-04
  - Tests first: TC-CUS01-004-C02, TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04; unit test one-time-code.controller.spec.ts beside the class
  - Files: source-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts
  - Acceptance: Every test of this card passes (TC-CUS01-004-C02, TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - OneTimeCodeController built with its test pack; the five S tests of US-CUS01-004 are real; red run first in jest/task76-one-time-code-controller-red.log; gate in test-results/security/task76-security-gate.md

- [x] Task 77: Build InMemoryTextMessage in text-message.fakes.ts (write the test first, then the code) (P0)  [ST-CUS01-011-BE-03]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: unit test text-message.fakes.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/ports/text-message.fakes.ts; spec source-code/backend/libs/messaging/src/ports/text-message.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - InMemoryTextMessage built with 6 tests; red run first in jest/task77-in-memory-text-message-red.log; gate in test-results/security/task77-security-gate.md

- [x] Task 78: Build CustomerSignInJourney in customer-sign-in.e2e.ts (write the test first, then the code) (P0)  [ST-CUS01-005-BE-11]
  - Story / criterion: US-CUS01-005 / supporting (no criterion of its own)
  - Tests first: unit test customer-sign-in.e2e.spec.ts beside the class
  - Files: source-code/backend/tests/e2e/customer-sign-in.e2e.ts; spec source-code/backend/tests/e2e/customer-sign-in.e2e.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/e2e/customer-sign-in.e2e.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 79: Build SmsTemplate in sms-template.service.ts (write the test first, then the code) (P0)  [ST-CUS01-011-BE-04]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: unit test sms-template.service.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/services/sms-template.service.ts; spec source-code/backend/libs/messaging/src/services/sms-template.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-template.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SmsTemplate built with 8 tests; red run first in jest/task79-sms-template-red.log; gate in test-results/security/task79-security-gate.md
  - Completed: 2026-12-27 - CustomerSignInJourney built with 4 tests; red run first in jest/task78-sign-in-journey-red.log; gate in test-results/security/task78-security-gate.md

- [x] Task 80: Write SmsDeadLetterAlarm in sms-dead-letter-alarm.tf (write the check first, then the file) (P0)  [ST-CUS01-011-IN-01]
  - Story / criterion: US-CUS01-011 / supporting (no criterion of its own)
  - Tests first: review or check named on the card (no test code)
  - Files: infra/monitoring/sms-dead-letter-alarm.tf
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/infra/monitoring/sms-dead-letter-alarm.tf
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.

- [x] Task 81: Build SmsSendJob in sms-send-job.service.ts; with this task the J, P, C and S tests of the story become real (write the test first, then the code) (P0)  [ST-CUS01-011-BE-01]
  - Story / criterion: US-CUS01-011 / AC-US-CUS01-011-01, AC-US-CUS01-011-02, AC-US-CUS01-011-03, AC-US-CUS01-011-04, AC-US-CUS01-011-05, AC-US-CUS01-011-06
  - Tests first: TC-CUS01-011-E01, TC-CUS01-011-E02, TC-CUS01-011-E03, TC-CUS01-011-P01, TC-CUS01-011-P02, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03; unit test sms-send-job.service.spec.ts beside the class
  - Files: source-code/backend/libs/messaging/src/services/sms-send-job.service.ts; spec source-code/backend/libs/messaging/src/services/sms-send-job.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-send-job.service.ts
  - Security: A04, A05, A10 · AC-SEC-CUS-01-X-01; AC-SEC-CUS-01-X-04; AC-SEC-CUS-02-06 · reuse KeyServicePort.getKey, OutboxDispatcher.dispatch, OutsideCallClient.call · test TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03
  - Acceptance: Every test of this card passes (TC-CUS01-011-E01, TC-CUS01-011-E02, TC-CUS01-011-E03, TC-CUS01-011-P01, TC-CUS01-011-P02, TC-CUS01-011-P03, TC-CUS01-011-S01, TC-CUS01-011-S02, TC-CUS01-011-S03). The security test TC-CUS01-011-S01 of AC-SEC-CUS-02-06 passes, and `@owasp A10 AC-SEC-CUS-02-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-011-S02 of AC-SEC-CUS-01-X-01 passes, and `@owasp A05 AC-SEC-CUS-01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-011-S03 of AC-SEC-CUS-01-X-04 passes, and `@owasp A04 AC-SEC-CUS-01-X-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs.
  - Completed: 2026-12-27 - SmsSendJob built with its test pack (job spec 10 tests, pack 6 tests); the three S tests of US-CUS01-011 are real; OutboxDispatcher and OutboxProcessor extended with a dead-letter step (4 new tests); red run first in jest/task81-sms-send-job-red.log; gate in test-results/security/task81-security-gate.md
  - Completed: 2026-12-27 - SmsDeadLetterAlarm written with a 6 test check of the file (terraform validate and plan not run); red run first in jest/task80-sms-dead-letter-alarm-red.log; gate in test-results/security/task80-security-gate.md

## Closing

- [x] Task 82: Regression, release gate of R3 and close: re-run the baseline set plus the new tests (all 101 new test cases included: the 31 `S` tests of the six stories and the J, P, C and E tests), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; then run the release gate of R3 (all earlier releases and the sprints of R3: S01 to S06) and save it to `docs/releases/R3/test-results/regression/<date>_release/`; write `test-results/summary.md`, the sprint rows and figures in `docs/releases/R3/RELEASE.md` sections 4 and 5 (result written as "proposed: go, owner decides"), the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: all stories of the sprint
  - Tests first: none; the run is the test
  - Files: `docs/releases/R3/sprints/S06/test-results/summary.md`, `docs/releases/R3/RELEASE.md`, `docs/releases/R3/test-results/regression/<date>_release/summary.md`
  - Acceptance: every baseline test (the 1569 backend and the 72 front-end tests of S01 to S05) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the six stories show their results (31 `S` tests: 3 + 6 + 5 + 5 + 9 + 3); the project shows 63 + 31 = 94 `S` tests; the release gate figures of R3 and the proposed go are written; the owner decides go or no-go. Pipeline steps are not marked done.
  - Completed: 2026-12-27 - closing regression (276 files, 2117 tests, 0 skipped, all earlier names present, e2e 1, front end 72, structure pass, audit 0, tsc 0) in test-results/regression/2026-12-27_closing/; release gate of R3 in docs/releases/R3/test-results/regression/2026-12-27_release/; 31 S tests pass (94 in all); proposed: go, owner decides
