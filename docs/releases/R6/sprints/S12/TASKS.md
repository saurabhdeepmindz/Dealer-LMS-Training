# TASKS · Sprint S12 · Release R6 (customer epics EPIC-CUS-03 and EPIC-CUS-02: programme definition, module switch, menu screen, idle notice; closes R6)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS03-001, US-CUS03-007, US-CUS02-007 and US-CUS02-008. The four stories are the whole of S12 in the release plan (30 cards: CUS03-001: 15, CUS03-007: 4, CUS02-007: 7, CUS02-008: 4; the plan marks 001 and 007 as cards built together and 007 and 008 as a pair). The cards are in one **build order**: the back end first (the two exceptions, the two interfaces, the two ports and their stand-ins, the module switch policy, the ETag, the content source, the programme service, its two DTOs and transformer, the route, then the three test cards: tenancy, the programme API spec and the module-switch API spec), then the front end in the order of what each card calls (the session client, the session-expired handler, the exit hook, the confirmation dialog, the menu row, the menu page and its route; then the session hook, the idle timer, the idle notice and the customer layout last, because it hosts the notice). This differs from the order column of each sub-task document in several places: the services are built before the route that calls them, the test pack that each document gives to one card is written inside the task of the card that owns each behaviour (the P cases of story 007 are written in the task of its API spec card, see the DECISIONS-LOG), and the page and layout cards are built after the cards they call. The security `S` tests and the J, P, E and C tests are written inside the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R6/sprints/S12/test-results/` (`jest/` holds the Vitest results of the back-end and front-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). Front-end specs live in `source-code/frontend/tests/unit/cus02/` and run with the vitest of the back-end install (`npm run test:unit`, no new package). S12 closes release R6, so the last task also runs the release gate (saved to `docs/releases/R6/test-results/regression/<date>_release/`).

Counts: 32 tasks = Task 0 baseline + 30 card tasks (US-CUS03-001: 15, US-CUS03-007: 4, US-CUS02-007: 7, US-CUS02-008: 4; Tasks 1 to 19 back end, Tasks 20 to 30 front end) + closing regression, release gate and close (Task 31).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` (back end or front end), `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S11 are reused (SessionGuard, RouteGuard, RateLimitGuard, StrictValidationPipe, ResponseMapper, FailClosedRunner, TenantContext, MaskedLogger, OutputEncoder and the rest named on the cards); the database, the clock, the published programme, the tenant settings and the server are ports with in-memory fakes. Any text from the server or the address is shown through OutputEncoder. The chat is a separate code base and is not built here.


- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S11: 2695 backend tests in 359 files, of which 140 are back-end security `S` tests, and 726 front-end tests in 66 files, of which 11 are `S` tests (151 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2695 backend tests, 1 e2e test and 726 front-end tests
  - Files: none
  - Acceptance: every earlier test is green and the run is saved. If an earlier test is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S12 holds no test, and two of the copied files are named `*.api.spec.ts` (the pseudo-code of the test cards 001-IN-02 and 007-IN-01), so the runner lists them as "No test suite found" until Tasks 18 and 19; `tsc` shows errors only in the copied front-end skeletons (8). Housekeeping done by `/prd` so that the structure check passes at the baseline: an `index.ts` skeleton was added to the folders `MenuPage`, `MenuRow`, `ConfirmDialog` and `IdleNotice` (F2; the cards complete them).
  - Completed: 2026-12-28 - baseline green: 2695 backend tests in 359 files (the two copied pseudo-code files of the test cards 001-IN-02 and 007-IN-01 hold no test and are listed as no test suite), 1 e2e, 726 front-end tests in 66 files, structure check passes in both, audit 0, back-end tsc 0 errors (front-end tsc 8 errors, all in the copied skeletons); equals the S11 closing run; saved in test-results/regression/2026-12-28_baseline.


- [x] Task 1: Build ModuleSwitchedOffException in module-switched-off.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-007-BE-03]
  - Story / criterion: US-CUS03-007 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-007.
  - Files: source-code/backend/libs/learning/src/errors/module-switched-off.exception.ts; spec source-code/backend/libs/learning/src/errors/module-switched-off.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/module-switched-off.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ModuleSwitchedOffException built: standard 404 NOT_FOUND, the same fixed body whatever the reason, the reason kept for the log only (4 tests); red run first in jest/task1-module-switched-off-exception-red.log; gate in test-results/security/task1-security-gate.md


- [x] Task 2: Build LaterModule in later-module.interface.ts (write the test first, then the code) (P0)  [ST-CUS03-007-BE-02]
  - Story / criterion: US-CUS03-007 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-007.
  - Files: source-code/backend/libs/learning/src/interfaces/later-module.interface.ts; spec source-code/backend/libs/learning/src/interfaces/later-module.interface.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/later-module.interface.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - LaterModule built: the assumed record of a later-phase module (kind, switch, clip address, answers) with a guard that refuses an unknown field, a made-up kind and bad shapes (4 tests); red run first in jest/task2-later-module-red.log; gate in test-results/security/task2-security-gate.md


- [x] Task 3: Build ProgrammeNotFoundException in programme-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-13]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/errors/programme-not-found.exception.ts; spec source-code/backend/libs/learning/src/errors/programme-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/programme-not-found.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeNotFoundException built: standard 404 NOT_FOUND, the same fixed body whatever the reason (4 tests); red run first in jest/task3-programme-not-found-exception-red.log; gate in test-results/security/task3-security-gate.md


- [x] Task 4: Build ProgrammeDefinition in programme-definition.interface.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-07]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/interfaces/programme-definition.interface.ts; spec source-code/backend/libs/learning/src/interfaces/programme-definition.interface.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/interfaces/programme-definition.interface.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeDefinition built: the programme record (version, unlock switch, stages with parts, modules) and a guard that refuses a missing field and any field outside the list, so no customer state can ride on it (5 tests); red run first in jest/task4-programme-definition-interface-red.log; gate in test-results/security/task4-security-gate.md


- [x] Task 5: Build ProgrammeSourcePort in programme-source.port.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-08]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/ports/programme-source.port.ts; spec source-code/backend/libs/learning/src/ports/programme-source.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeSourcePort built: the door to the published programme with a guard for the answer of the owner epic (4 tests); red run first in jest/task5-programme-source-port-red.log; gate in test-results/security/task5-security-gate.md


- [x] Task 6: Build ProgrammeSettingsPort in programme-settings.port.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-11]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/ports/programme-settings.port.ts; spec source-code/backend/libs/learning/src/ports/programme-settings.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeSettingsPort built: the door to the tenant's programme settings with a guard for the answer of the owner epic (4 tests); red run first in jest/task6-programme-settings-port-red.log; gate in test-results/security/task6-security-gate.md


- [x] Task 7: Build InMemoryProgrammeSource in programme-source.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-09]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/ports/programme-source.fakes.ts; spec source-code/backend/libs/learning/src/ports/programme-source.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - InMemoryProgrammeSource built: answers from what a test seeded per tenant, an empty programme for any other tenant, copies, failNext and answerNext (5 tests); red run first in jest/task7-programme-source-fakes-red.log; gate in test-results/security/task7-security-gate.md


- [x] Task 8: Build InMemoryProgrammeSettings in programme-settings.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-12]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/ports/programme-settings.fakes.ts; spec source-code/backend/libs/learning/src/ports/programme-settings.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - InMemoryProgrammeSettings built: answers from what a test seeded per tenant, the safe default (unlock in order, no later-phase module on) for any other tenant, copies, failNext and answerNext (4 tests); red run first in jest/task8-programme-settings-fakes-red.log; gate in test-results/security/task8-security-gate.md


- [x] Task 9: Build ModuleSwitchPolicy in module-switch.policy.ts (write the test first, then the code) (P0)  [ST-CUS03-007-BE-01]
  - Story / criterion: US-CUS03-007 / AC-US-CUS03-007-01 to 08 (the J cases), AC-US-CUS03-007-09
  - Tests first: Cases TC-CUS03-007-J01, TC-CUS03-007-J02, TC-CUS03-007-J03, TC-CUS03-007-J04, TC-CUS03-007-J05, TC-CUS03-007-J06, TC-CUS03-007-J07, TC-CUS03-007-J08, TC-CUS03-007-S01. Unit test: each rule at its limit, one below and one above; a spy on the log lines shows only counts.
  - Files: source-code/backend/libs/learning/src/policies/module-switch.policy.ts; spec source-code/backend/libs/learning/src/policies/module-switch.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/module-switch.policy.ts
  - Security: A02 - AC-SEC-CUS-03-X-05 - No child data and no reaction time reach a log
  - Acceptance: Every test of this card passes (TC-CUS03-007-J01, TC-CUS03-007-J02, TC-CUS03-007-J03, TC-CUS03-007-J04, TC-CUS03-007-J05, TC-CUS03-007-J06, TC-CUS03-007-J07, TC-CUS03-007-J08, TC-CUS03-007-S01). The security test TC-CUS03-007-S01 of AC-SEC-CUS-03-X-05 passes, and `@owasp A02 AC-SEC-CUS-03-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ModuleSwitchPolicy built: a later-phase module is offered only when the tenant switched it on (off by default, an unreadable switch is off), a module off answers a 404 that looks like a missing item, a module passes as supplied and a record with a reaction time, pass mark or child name is dropped, only counts are logged (13 tests: J01-J08 and S01); the names reactiontime and childname were added to the platform list of sensitive fields; red run first in jest/task9-module-switch-policy-red.log; gate in test-results/security/task9-security-gate.md


- [x] Task 10: Build ProgrammeEtag in programme-etag.service.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-06]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/services/programme-etag.service.ts; spec source-code/backend/libs/learning/src/services/programme-etag.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-etag.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeEtag built: a strong tag (hash) of tenant, version and switches that holds nothing of the tenant, order of the switches ignored, matches reads one tag or a list and never a star (7 tests); red run first in jest/task10-programme-etag-red.log; gate in test-results/security/task10-security-gate.md


- [x] Task 11: Build ContentProgrammeSource in content-programme-source.service.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-10]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/libs/learning/src/services/content-programme-source.service.ts; spec source-code/backend/libs/learning/src/services/content-programme-source.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-programme-source.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ContentProgrammeSource built over two small doors of the content epic (stand-ins in the test): stages and lessons in order with the published version, nothing else, an orphan lesson left out, a bad answer refused (5 tests); red run first in jest/task11-content-programme-source-red.log; gate in test-results/security/task11-security-gate.md


- [x] Task 12: Build ProgrammeDefinitionService in programme-definition.service.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-05]
  - Story / criterion: US-CUS03-001 / AC-US-CUS03-001-01, AC-US-CUS03-001-02, AC-US-CUS03-001-03, AC-US-CUS03-001-05, AC-US-CUS03-001-06
  - Tests first: Cases TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/learning/src/services/programme-definition.service.ts; spec source-code/backend/libs/learning/src/services/programme-definition.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-definition.service.ts
  - Security: A01, A04 - AC-SEC-CUS-05-02; AC-SEC-CUS-05-06 - Tenant and customer come from the session, never from a request value; A failed lookup refuses; no stage is open by default
  - Acceptance: Every test of this card passes (TC-CUS03-001-J01, TC-CUS03-001-J02, TC-CUS03-001-J03, TC-CUS03-001-S02, TC-CUS03-001-S03). The security test TC-CUS03-001-S02 of AC-SEC-CUS-05-02 passes, and `@owasp A01 AC-SEC-CUS-05-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S03 of AC-SEC-CUS-05-06 passes, and `@owasp A04 AC-SEC-CUS-05-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeDefinitionService built: the tenant comes from the session (read has no argument), the lookups run inside the fail-closed runner and a failed or bad answer refuses with no stage, hidden stages are left out and the tenant's order is kept, the later-phase modules and the ETag (with the unlock switch) are in the answer, no customer data (14 tests: J01-J03, S02, S03); red run first in jest/task12-programme-definition-service-red.log; gate in test-results/security/task12-security-gate.md


- [x] Task 13: Build ProgrammeRequestDto in programme-request.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-02]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/programme-request.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-request.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeRequestDto built: the route takes no query, the If-None-Match header is read in any case and checked as plain characters, anything else refused by name (5 tests); red run first in jest/task13-programme-request-dto-red.log; gate in test-results/security/task13-security-gate.md


- [x] Task 14: Build ProgrammeResponseDto in programme-response.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-03]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeResponseDto built: the field lists of the answer, the stage and the part, a shape check that refuses any field outside them, and the cache rule (4 tests); red run first in jest/task14-programme-response-dto-red.log; gate in test-results/security/task14-security-gate.md


- [x] Task 15: Build ProgrammeTransformer in programme.transformer.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-04]
  - Story / criterion: US-CUS03-001 / AC-US-CUS03-001-09
  - Tests first: Cases TC-CUS03-001-S06. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/programme.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/programme.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/programme.transformer.ts
  - Security: A01 - AC-SEC-CUS-03-X-03 - The cached programme holds no customer state
  - Acceptance: Every test of this card passes (TC-CUS03-001-S06). The security test TC-CUS03-001-S06 of AC-SEC-CUS-03-X-03 passes, and `@owasp A01 AC-SEC-CUS-03-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeTransformer built: the programme is mapped with the platform response mapper so only the stage id, name, order, minutes, hidden flag and parts leave; a secret, state or personal field in the input never comes out (5 tests, S06); the learning library index now exports the programme classes; red run first in jest/task15-programme-transformer-red.log; gate in test-results/security/task15-security-gate.md


- [x] Task 16: Build ProgrammeController in programme.controller.ts (write the test first, then the code) (P0)  [ST-CUS03-001-BE-01]
  - Story / criterion: US-CUS03-001 / AC-US-CUS03-001-01, AC-US-CUS03-001-02, AC-US-CUS03-001-03, AC-US-CUS03-001-04, AC-US-CUS03-001-07, AC-US-CUS03-001-08
  - Tests first: Cases TC-CUS03-001-C01, TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/programme/programme.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/programme/programme.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/programme.controller.ts
  - Security: A01, A04, A05 - AC-SEC-CUS-03-X-01; AC-SEC-CUS-03-X-02; AC-SEC-CUS-05-01 - Programme read refused without a valid session; refusal is logged; Page size and sort limited to the contract's values; Failure answers with the standard body, no stack or library name
  - Acceptance: Every test of this card passes (TC-CUS03-001-C01, TC-CUS03-001-P01, TC-CUS03-001-P02, TC-CUS03-001-P03, TC-CUS03-001-S01, TC-CUS03-001-S04, TC-CUS03-001-S05). The security test TC-CUS03-001-S01 of AC-SEC-CUS-05-01 passes, and `@owasp A01 AC-SEC-CUS-05-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S04 of AC-SEC-CUS-03-X-01 passes, and `@owasp A04 AC-SEC-CUS-03-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS03-001-S05 of AC-SEC-CUS-03-X-02 passes, and `@owasp A05 AC-SEC-CUS-03-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeController built: GET api/customer/v1/programme through the guards, no query field accepted (S04), the If-None-Match tag gives 304 with no body, 200 carries the tag and the cache rule, no customer state, the standard failure body without stack or library names (S05), 60 a minute (12 tests: P01-P03, S01, S04, S05, C01); the right customer.programme.read and the rate are suggestions (DECISIONS-LOG); red run first in jest/task16-programme-controller-red.log; gate in test-results/security/task16-security-gate.md


- [x] Task 17: Build ProgrammeTenancyCases in programme.tenancy.ts (write the test first, then the code) (P0)  [ST-CUS03-001-IN-01]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/tests/tenancy/programme.tenancy.ts; spec source-code/backend/tests/tenancy/programme.tenancy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/tenancy/programme.tenancy.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ProgrammeTenancyCases built: the programme (read through the real service, as the route does) and the module switches walk the tenancy probe in both directions with no stage, switch or error text crossing, nothing of tenant A changes from tenant B, real rows are planted, and a source that ignores the tenant is named (5 tests); API-PRG-03, -05 and -06 are added when their routes are built (S13, S14); red run first in jest/task17-programme-tenancy-red.log; gate in test-results/security/task17-security-gate.md


- [x] Task 18: Build ProgrammeDefinitionApiSpec in programme-definition.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-001-IN-02]
  - Story / criterion: US-CUS03-001 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS03-001.
  - Files: source-code/backend/tests/api/programme-definition.api.spec.ts; spec source-code/backend/tests/api/programme-definition.api.spec.ts (the file is the spec)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/programme-definition.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: the pseudo-code file is named `*.api.spec.ts` and holds no test; the card is itself a test, so the file is replaced by the real spec (the red run is the runner's 'No test suite found').
  - Completed: 2026-12-28 - ProgrammeDefinitionApiSpec built (the spec file replaces the copied pseudo-code; a small shared helper, programme-api.world.ts, builds the running programme route for it and for the module-switch spec): the happy case against the contract, the 304, 401, 403, another tenant, 422, and no mobile number, name or internal id in any answer (7 tests); red run first in jest/task18-programme-definition-api-red.log (the copied file held no test); gate in test-results/security/task18-security-gate.md


- [x] Task 19: Build ModuleSwitchApiSpec in module-switch.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-007-IN-01]
  - Story / criterion: US-CUS03-007 / AC-US-CUS03-007-01 to 08 (the P cases, over the route)
  - Tests first: Cases TC-CUS03-007-P01, TC-CUS03-007-P02, TC-CUS03-007-P03, TC-CUS03-007-P04, TC-CUS03-007-P05, TC-CUS03-007-P06, TC-CUS03-007-P07, TC-CUS03-007-P08. API test (P cases): the programme route answers as the contract says with the module switches of the tenant (each later-phase module off in the MVP, on when the tenant switches it on); this card is itself a test.
  - Files: source-code/backend/tests/api/module-switch.api.spec.ts; spec source-code/backend/tests/api/module-switch.api.spec.ts (the file is the spec)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/module-switch.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: the pseudo-code file is named `*.api.spec.ts` and holds no test; the card is itself a test, so the file is replaced by the real spec (the red run is the runner's 'No test suite found').
  - Completed: 2026-12-28 - ModuleSwitchApiSpec built (the spec file replaces the copied pseudo-code): the eight P cases of story 007 over the programme route, in the MVP no hazard scenarios and no reaction-time module are offered, a module is offered by kind only when the tenant switched it on, with no clip, answer text, pass mark or reaction time in any answer (8 tests); API-PRG-03 is built in S14; red run first in jest/task19-module-switch-api-red.log (the copied file held no test); gate in test-results/security/task19-security-gate.md


- [x] Task 20: Build SessionApi in session.service.ts (write the test first, then the code) (P0)  [ST-CUS02-007-FE-06]
  - Story / criterion: US-CUS02-007 / supporting (no criterion of its own)
  - Tests first: Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-CUS02-007.
  - Files: source-code/frontend/src/features/auth/services/session.service.ts; spec source-code/frontend/tests/unit/cus02/session-api.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/services/session.service.ts
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - SessionApi built; 6 tests green


- [x] Task 21: Build SessionExpiredHandler in session-expired-handler.ts (write the test first, then the code) (P0)  [ST-CUS02-007-FE-07]
  - Story / criterion: US-CUS02-007 / AC-US-CUS02-007-10
  - Tests first: Cases TC-CUS02-007-S01. Unit test (Vitest): the helper does what its pseudo-code says.
  - Files: source-code/frontend/src/lib/session-expired-handler.ts; spec source-code/frontend/tests/unit/cus02/session-expired-handler.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/session-expired-handler.ts
  - Security: A07 - AC-SEC-CUS-20-01 - A stale screen or the Back button after exit shows Session ended and no earlier detail
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (TC-CUS02-007-S01). The security test TC-CUS02-007-S01 of AC-SEC-CUS-20-01 passes, and `@owasp A07 AC-SEC-CUS-20-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - SessionExpiredHandler built and wired into the shared client; 6 tests green


- [x] Task 22: Build useExitSession in useExitSession.ts (write the test first, then the code) (P0)  [ST-CUS02-007-FE-05]
  - Story / criterion: US-CUS02-007 / AC-US-CUS02-007-11
  - Tests first: Cases TC-CUS02-007-S02. Unit test (Vitest): loading, success and each error state.
  - Files: source-code/frontend/src/features/auth/hooks/useExitSession.ts; spec source-code/frontend/tests/unit/cus02/use-exit-session.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useExitSession.ts
  - Security: A04 - AC-SEC-CUS-20-03 - A double tap on Exit session sends one end call
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-20-menu.html; UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (TC-CUS02-007-S02). The security test TC-CUS02-007-S02 of AC-SEC-CUS-20-03 passes, and `@owasp A04 AC-SEC-CUS-20-03` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - useExitSession built; 7 tests green


- [x] Task 23: Build ConfirmDialog in ConfirmDialog.tsx (write the test first, then the code) (P0)  [ST-CUS02-007-FE-04]
  - Story / criterion: US-CUS02-007 / supporting (no criterion of its own)
  - Tests first: Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-007.
  - Files: source-code/frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx; spec source-code/frontend/tests/unit/cus02/confirm-dialog.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/shared/ConfirmDialog/ConfirmDialog.tsx
  - HF reference: HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks scrim, modal, modal-head, modal-foot, btn-primary, btn-secondary; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned; the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ConfirmDialog built; 9 tests green; HF modal/button/menu/notice CSS ported into customer.css


- [x] Task 24: Build MenuRow in MenuRow.tsx (write the test first, then the code) (P0)  [ST-CUS02-007-FE-03]
  - Story / criterion: US-CUS02-007 / supporting (no criterion of its own)
  - Tests first: Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-007.
  - Files: source-code/frontend/src/features/auth/components/MenuRow/MenuRow.tsx; spec source-code/frontend/tests/unit/cus02/menu-row.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuRow/MenuRow.tsx
  - HF reference: HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks cx-row, cx-row g pct, cx-row danger; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned; the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - MenuRow built; 7 tests green


- [x] Task 25: Build MenuPage in MenuPage.tsx (write the test first, then the code) (P0)  [ST-CUS02-007-FE-02]
  - Story / criterion: US-CUS02-007 / AC-US-CUS02-007-01, AC-US-CUS02-007-02, AC-US-CUS02-007-03, AC-US-CUS02-007-04, AC-US-CUS02-007-05, AC-US-CUS02-007-06, AC-US-CUS02-007-07, AC-US-CUS02-007-08, AC-US-CUS02-007-09, AC-US-CUS02-007-12
  - Tests first: Cases TC-CUS02-007-C02, TC-CUS02-007-C05, TC-CUS02-007-E01, TC-CUS02-007-E02, TC-CUS02-007-E03, TC-CUS02-007-E04, TC-CUS02-007-E05, TC-CUS02-007-E06, TC-CUS02-007-E07, TC-CUS02-007-E08, TC-CUS02-007-E09, TC-CUS02-007-J01, TC-CUS02-007-J02, TC-CUS02-007-J03, TC-CUS02-007-J04, TC-CUS02-007-J05, TC-CUS02-007-J06, TC-CUS02-007-J07, TC-CUS02-007-J08, TC-CUS02-007-J09, TC-CUS02-007-S03. Component test (Vitest): each state of the screen with English and Hindi text.
  - Files: source-code/frontend/src/features/auth/components/MenuPage/MenuPage.tsx; spec source-code/frontend/tests/unit/cus02/menu-page.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/components/MenuPage/MenuPage.tsx
  - Security: A02 - AC-SEC-CUS-20-04 - The menu shows the name as text and never the mobile number
  - HF reference: HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks cx-asst compact, cx-note; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned; the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (TC-CUS02-007-C02, TC-CUS02-007-C05, TC-CUS02-007-E01, TC-CUS02-007-E02, TC-CUS02-007-E03, TC-CUS02-007-E04, TC-CUS02-007-E05, TC-CUS02-007-E06, TC-CUS02-007-E07, TC-CUS02-007-E08, TC-CUS02-007-E09, TC-CUS02-007-J01, TC-CUS02-007-J02, TC-CUS02-007-J03, TC-CUS02-007-J04, TC-CUS02-007-J05, TC-CUS02-007-J06, TC-CUS02-007-J07, TC-CUS02-007-J08, TC-CUS02-007-J09, TC-CUS02-007-S03). The security test TC-CUS02-007-S03 of AC-SEC-CUS-20-04 passes, and `@owasp A02 AC-SEC-CUS-20-04` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: the E cases are Playwright cases in the sub-task document; no browser is available, so they are written as component tests that carry the same case ids. The UX proof of the three states is the markup comparison with HF-CUS-20-menu.html (English and Hindi); the pixel comparison is not run.
  - Completed: 2026-12-28 - MenuPage built; 29 tests green (J01-J09, E01-E09, S03, C02, C05, UX)


- [x] Task 26: Build MenuRoute in page.tsx (write the test first, then the code) (P0)  [ST-CUS02-007-FE-01]
  - Story / criterion: US-CUS02-007 / supporting (no criterion of its own)
  - Tests first: Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-CUS02-007.
  - Files: source-code/frontend/src/app/(customer)/menu/page.tsx; spec source-code/frontend/tests/unit/cus02/menu-route.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/menu/page.tsx
  - HF reference: HF-CUS-20-menu.html; states main, hindi-labels, certificate-earned; blocks the whole screen; UX cases UX-CUS-20-main, UX-CUS-20-hindi-labels, UX-CUS-20-certificate-earned; the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - MenuRoute built; 4 tests green


- [x] Task 27: Build useSession in useSession.ts (write the test first, then the code) (P0)  [ST-CUS02-008-FE-04]
  - Story / criterion: US-CUS02-008 / supporting (no criterion of its own)
  - Tests first: Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-CUS02-008.
  - Files: source-code/frontend/src/features/auth/hooks/useSession.ts; spec source-code/frontend/tests/unit/cus02/use-session.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useSession.ts
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - useSession built; 8 tests green


- [x] Task 28: Build useIdleTimer in useIdleTimer.ts (write the test first, then the code) (P0)  [ST-CUS02-008-FE-03]
  - Story / criterion: US-CUS02-008 / AC-US-CUS02-008-12
  - Tests first: Cases TC-CUS02-008-S01. Unit test (Vitest): loading, success and each error state.
  - Files: source-code/frontend/src/features/auth/hooks/useIdleTimer.ts; spec source-code/frontend/tests/unit/cus02/use-idle-timer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/auth/hooks/useIdleTimer.ts
  - Security: A07 - AC-SEC-CUS-21-01 - When the server ended the session the screen shows no personal details and opens Session ended
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (TC-CUS02-008-S01). The security test TC-CUS02-008-S01 of AC-SEC-CUS-21-01 passes, and `@owasp A07 AC-SEC-CUS-21-01` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - useIdleTimer built; 17 tests green (S01)


- [x] Task 29: Build IdleNotice in IdleNotice.tsx (write the test first, then the code) (P0)  [ST-CUS02-008-FE-02]
  - Story / criterion: US-CUS02-008 / supporting (no criterion of its own)
  - Tests first: Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-CUS02-008.
  - Files: source-code/frontend/src/components/layout/IdleNotice/IdleNotice.tsx; spec source-code/frontend/tests/unit/cus02/idle-notice.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/components/layout/IdleNotice/IdleNotice.tsx
  - HF reference: HF-CUS-21-are-you-still-there.html; states main, counter-in-the-last-5-seconds-red, hindi-text; blocks cb-over, cb-ghost (dimmed copy of the screen); cb-scrim, cb-dlg (dialog); cb-count-n, cdn, red; UX cases UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text; the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - IdleNotice built; 11 tests green


- [x] Task 30: Build CustomerLayout in layout.tsx (write the test first, then the code) (P0)  [ST-CUS02-008-FE-01]
  - Story / criterion: US-CUS02-008 / AC-US-CUS02-008-01, AC-US-CUS02-008-02, AC-US-CUS02-008-03, AC-US-CUS02-008-04, AC-US-CUS02-008-05, AC-US-CUS02-008-06, AC-US-CUS02-008-07, AC-US-CUS02-008-08, AC-US-CUS02-008-09, AC-US-CUS02-008-10, AC-US-CUS02-008-11
  - Tests first: Cases TC-CUS02-008-C05, TC-CUS02-008-C06, TC-CUS02-008-E01, TC-CUS02-008-E02, TC-CUS02-008-E03, TC-CUS02-008-E04, TC-CUS02-008-E05, TC-CUS02-008-E06, TC-CUS02-008-E07, TC-CUS02-008-E08, TC-CUS02-008-E09, TC-CUS02-008-E10, TC-CUS02-008-E11, TC-CUS02-008-J01, TC-CUS02-008-J02, TC-CUS02-008-J03, TC-CUS02-008-J04, TC-CUS02-008-J05, TC-CUS02-008-J06, TC-CUS02-008-J07, TC-CUS02-008-J08, TC-CUS02-008-J09, TC-CUS02-008-J10, TC-CUS02-008-J11. Unit test (Vitest): the helper does what its pseudo-code says.
  - Files: source-code/frontend/src/app/(customer)/layout.tsx; spec source-code/frontend/tests/unit/cus02/customer-layout.spec.tsx
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/layout.tsx
  - HF reference: No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-CUS-21-are-you-still-there.html; UX-CUS-21-main, UX-CUS-21-counter-in-the-last-5-seconds-red, UX-CUS-21-hindi-text); the markup, class names (cx-*, cb-*) and texts of the HF page are used as they are
  - Acceptance: Every test of this card passes (TC-CUS02-008-C05, TC-CUS02-008-C06, TC-CUS02-008-E01, TC-CUS02-008-E02, TC-CUS02-008-E03, TC-CUS02-008-E04, TC-CUS02-008-E05, TC-CUS02-008-E06, TC-CUS02-008-E07, TC-CUS02-008-E08, TC-CUS02-008-E09, TC-CUS02-008-E10, TC-CUS02-008-E11, TC-CUS02-008-J01, TC-CUS02-008-J02, TC-CUS02-008-J03, TC-CUS02-008-J04, TC-CUS02-008-J05, TC-CUS02-008-J06, TC-CUS02-008-J07, TC-CUS02-008-J08, TC-CUS02-008-J09, TC-CUS02-008-J10, TC-CUS02-008-J11). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the front end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: the E cases are written as component and controller tests with the same case ids (no browser). The UX proof of the three states is the markup comparison with HF-CUS-21-are-you-still-there.html; the pixel comparison is not run.
  - Completed: 2026-12-28 - CustomerLayout built (IdleGuard in the auth feature); 20 tests green (J01-J11, E01-E11, C05, C06, UX)

## Closing

- [x] Task 31: Regression, release gate and close: re-run the baseline set plus the new tests (the 78 new test cases of the four stories: 11 `S` tests, 31 J, 11 P, 20 E and 5 C cases, plus the unit tests of the 30 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; run the full back-end suite twice and save the log of any failure; run the release gate of R6 (all earlier releases and the sprints of R6) and save it to `docs/releases/R6/test-results/regression/<date>_release/`; write `test-results/summary.md`, sections 3, 4 and 5 of `docs/releases/R6/RELEASE.md` (result proposed: go, owner decides), the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: US-CUS03-001, 007, US-CUS02-007, 008
  - Tests first: none; the run is the test
  - Files: `docs/releases/R6/sprints/S12/test-results/summary.md`, `docs/releases/R6/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2695 backend and the 726 front-end tests of S01 to S11) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the four stories show their results (11 `S` tests: 001: 6, 007: 1, CUS02-007: 3, CUS02-008: 1); the project shows 151 + 11 = 162 `S` tests; the structure allow-list is empty; the release gate and the UX markup comparison are written into RELEASE.md and summary.md. The go / no-go is written as proposed: go, and the owner decides. Pipeline steps are not marked done.
  - Completed: 2026-12-28 - Closing regression, release gate and close done: 2814 back-end and 852 front-end tests green, 78 of 78 case ids, 162 S tests; proposed: go, owner decides

