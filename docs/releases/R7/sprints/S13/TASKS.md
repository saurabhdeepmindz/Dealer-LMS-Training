# TASKS · Sprint S13 · Release R7 (customer epic EPIC-CUS-03: stage state and unlock order, tip rules, vehicle models; first sprint of R7)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS03-002, US-CUS03-004 and US-CUS03-005. The three stories are the whole of S13 in the release plan (27 cards, all back end: CUS03-002: 10, CUS03-004: 8, CUS03-005: 9; the plan marks 002 and 004 as cards built together). The cards are in one **build order**: the small errors and tables first (the two refusals, the signal for general tips, the stage and tip transition tables), then the two records and their repositories and migrations, then the limits and the rule classes (tip step policy, unlock policy, next step picker), then the two services that the progress read and save routes call (stage progress, lesson progress), then the vehicle model chain (the port, its stand-in, the catalogue, the two DTOs, the transformer and the route), and last the three API spec cards. This differs from the order column of each sub-task document in several places: the services are built before the route that calls them, and the test pack that each document gives to one card is written inside the task of the card that owns each behaviour (the P cases of stories 002 and 004 are HTTP cases of the progress read and save routes of EPIC-CUS-02 and are written in the tasks of the API spec cards, see the DECISIONS-LOG). The J, P, S and C tests are written in the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R7/sprints/S13/test-results/` (`jest/` holds the Vitest results of the back-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). S13 has no front-end card; the front-end suite is run whole at the baseline and at the close. S13 does not close R7 (S14 does), so there is no release gate here.

Counts: 29 tasks = Task 0 baseline + 27 card tasks (US-CUS03-002: 10, US-CUS03-004: 8, US-CUS03-005: 9; all back end) + closing regression and close (Task 28).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` (back end), `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S12 are reused (RouteGuard, RateLimitGuard, StrictValidationPipe, SortFilterWhitelist, RequestLimitsPolicy, ResponseMapper, StatusTransitionPolicy, FailClosedRunner, TransactionHelper, TenantContext, MaskedLogger, AuditWriter and the rest named on the cards); the database, the clock, the published programme, the tenant settings and the vehicle models are ports with in-memory fakes. The chat is a separate code base and is not built here.


- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S12: 2814 backend tests in 378 files, of which 147 are back-end security `S` tests, and 852 front-end tests in 77 files, of which 15 are `S` tests (162 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2814 backend tests, 1 e2e test and 852 front-end tests
  - Files: none
  - Acceptance: every earlier test is green and the run is saved. If an earlier test is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S13 holds no test, and three of the copied files are named `*.api.spec.ts` (the pseudo-code of the test cards 002-IN-01, 004-IN-01 and 005-IN-01), so the runner lists them as "No test suite found" until Tasks 25, 26 and 27.
  - Completed: 2026-12-28 - baseline green: 2814 backend tests in 378 files (the three copied pseudo-code files of the test cards hold no test and are listed as no test suite), 1 e2e, 852 front-end tests in 77 files, structure check passes in both (back end after the skeleton files of the two repository folders), audit 0, tsc 0 errors in both; equals the S12 closing run; saved in test-results/regression/2026-12-28_baseline.


- [x] Task 1: Build StageLockedException in stage-locked.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-07]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/errors/stage-locked.exception.ts; spec source-code/backend/libs/learning/src/errors/stage-locked.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/stage-locked.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageLockedException built: a 403 with the same code and message as every refusal of access, so it never tells a locked stage from a missing one, the reason kept for the log only (4 tests); red run first in jest/task1-stage-locked-exception-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build PolicyLookupException in policy-lookup.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-08]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/errors/policy-lookup.exception.ts; spec source-code/backend/libs/learning/src/errors/policy-lookup.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/policy-lookup.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - PolicyLookupException built: the fail-closed refusal of a failed setting or stage lookup, 403 with the standard failed-check code and a fixed message, the cause kept for the log only (3 tests); red run first in jest/task2-policy-lookup-exception-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build ModelNotCoveredException in model-not-covered.exception.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-08]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: Unit test: the signal carries a code and a safe message, holds no personal data and is not turned into an error body (the lesson open turns it into general tips). No case id of its own: it carries US-CUS03-005.
  - Files: source-code/backend/libs/learning/src/errors/model-not-covered.exception.ts; spec source-code/backend/libs/learning/src/errors/model-not-covered.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/model-not-covered.exception.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - ModelNotCoveredException built: the signal that turns a lesson open into general tips, a safe code and message, only the reason none or not-covered, no model name (4 tests); red run first in jest/task3-model-not-covered-exception-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build StageTransitionTable in stage-transition.table.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-04]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/policies/stage-transition.table.ts; spec source-code/backend/libs/learning/src/policies/stage-transition.table.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-transition.table.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageTransitionTable built: locked to open and open to done as frozen data for the platform status policy, done final, prototype names refused (6 tests); red run first in jest/task4-stage-transition-table-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build TipTransitionTable in tip-transition.table.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-02]
  - Story / criterion: US-CUS03-004 / supporting (no criterion of its own)
  - Tests first: Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS03-004.
  - Files: source-code/backend/libs/learning/src/policies/tip-transition.table.ts; spec source-code/backend/libs/learning/src/policies/tip-transition.table.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-transition.table.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - TipTransitionTable built: not started to seen or skipped and skipped to seen as frozen data for the platform status policy, seen final (6 tests); red run first in jest/task5-tip-transition-table-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build StageState in stage-state.model.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-05]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/models/stage-state.model.ts; spec source-code/backend/libs/learning/src/models/stage-state.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/stage-state.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageState built: the record of the stage_state table with seven columns and nothing else, the three states, a finish time only for a done stage, tenant-scoped reads (7 tests); red run first in jest/task6-stage-state-model-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build TipState in tip-state.model.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-05]
  - Story / criterion: US-CUS03-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS03-004.
  - Files: source-code/backend/libs/learning/src/models/tip-state.model.ts; spec source-code/backend/libs/learning/src/models/tip-state.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/models/tip-state.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - TipState built: the record of the tip_state table with seven columns and nothing else, seen or skipped only, no name, number or reaction time, tenant-scoped reads (6 tests); red run first in jest/task7-tip-state-model-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build StageStateRepository in stage-state/contract.ts (with database.ts, in-memory.fakes.ts and index.ts of the folder, rule B5) (write the test first, then the code) (P0)  [ST-CUS03-002-BE-06]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Contract test on the in-memory stand-in and on the database class over a fake SQL runner: each method with two tenants; the other tenant's rows never appear; every value is a binding. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/repositories/stage-state/contract.ts; also source-code/backend/libs/learning/src/repositories/stage-state/database.ts; source-code/backend/libs/learning/src/repositories/stage-state/in-memory.fakes.ts; source-code/backend/libs/learning/src/repositories/stage-state/index.ts; spec source-code/backend/libs/learning/src/repositories/stage-state/contract.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/stage-state/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageStateRepository built: the only door to the stage_state table with find, listByCustomer and upsert, one row per tenant, customer and stage, every value a binding with the tenant filter first, in-memory stand-in with the same rules, two tenants never meet (11 tests); red run first in jest/task8-stage-state-repository-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build TipStateRepository in tip-state/contract.ts (with database.ts, in-memory.fakes.ts and index.ts of the folder, rule B5) (write the test first, then the code) (P0)  [ST-CUS03-004-BE-04]
  - Story / criterion: US-CUS03-004 / supporting (no criterion of its own)
  - Tests first: Contract test on the in-memory stand-in and on the database class over a fake SQL runner: each method with two tenants; the other tenant's rows never appear; every value is a binding. No case id of its own: it carries US-CUS03-004.
  - Files: source-code/backend/libs/learning/src/repositories/tip-state/contract.ts; also source-code/backend/libs/learning/src/repositories/tip-state/database.ts; source-code/backend/libs/learning/src/repositories/tip-state/in-memory.fakes.ts; source-code/backend/libs/learning/src/repositories/tip-state/index.ts; spec source-code/backend/libs/learning/src/repositories/tip-state/contract.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/repositories/tip-state/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - TipStateRepository built: the only door to the tip_state table with find, listByLesson, listByStage and upsert, one row per tenant, customer, lesson and tip, every value a binding with the tenant filter first, in-memory stand-in with the same rules, two tenants never meet (13 tests); red run first in jest/task9-tip-state-repository-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build CreateStageStateMigration in YYYYMMDDHHmm_create_stage_state.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-09]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Migration test with a recording SQL runner (no real database): up makes the table with tenant_id and the row-level policy; down removes the policy first and then the table. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.ts; spec source-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CreateStageStateMigration built: stage_state with the columns of the LLD, the three states, a finish time only for a done stage, one row per tenant, customer and stage, the tenant policy; down in reverse order (6 tests, statements recorded, no database run); red run first in jest/task10-create-stage-state-migration-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build CreateTipStateMigration in YYYYMMDDHHmm_create_tip_state.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-06]
  - Story / criterion: US-CUS03-004 / supporting (no criterion of its own)
  - Tests first: Migration test with a recording SQL runner (no real database): up makes the table with tenant_id and the row-level policy; down removes the policy first and then the table. No case id of its own: it carries US-CUS03-004.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.ts; spec source-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CreateTipStateMigration built: tip_state with the columns of the LLD, seen or skipped only, one row per tenant, customer, lesson and tip, the tenant policy; down in reverse order (6 tests, statements recorded, no database run); the Task 9 list-by-stage query now binds uuid[] to match the uuid columns; red run first in jest/task11-create-tip-state-migration-red.log; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build LearningLimits in learning-limits.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-07]
  - Story / criterion: US-CUS03-004 / see Tests first (criteria AC-US-CUS03-004-01 to 14 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-004-S04. Unit test: the save rule is read from the settings with the suggested default of 30 a minute, a bad value stops the start and names the setting; the page size and search length limits come from one place.
  - Files: source-code/backend/config/learning-limits.ts; spec source-code/backend/config/learning-limits.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/config/learning-limits.ts
  - Security: A04 - AC-SEC-CUS-06-08 - Saves above the stated rate are limited
  - Acceptance: Every test of this card passes (TC-CUS03-004-S04). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - LearningLimits built: the save rule (30 a minute, suggested, from settings) and the page and search limits (100 and 50, never above the platform page limit), a bad value stops the start and names the setting; S04 passes; red run first in jest/task12-learning-limits-red.log; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build TipStepPolicy in tip-step.policy.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-03]
  - Story / criterion: US-CUS03-004 / see Tests first (criteria AC-US-CUS03-004-01 to 14 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-004-S01. Unit test: each rule at its limit, one below and one above.
  - Files: source-code/backend/libs/learning/src/policies/tip-step.policy.ts; spec source-code/backend/libs/learning/src/policies/tip-step.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/tip-step.policy.ts
  - Security: A03 - AC-SEC-CUS-06-03 - A wrong state or a tip number outside the lesson is refused naming the field
  - Acceptance: Every test of this card passes (TC-CUS03-004-S01). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - TipStepPolicy built: a state outside seen, skipped, done and a tip number that is not a whole number inside the lesson are refused with the standard 422 naming the field and never repeating the value; S01 passes (6 tests); red run first in jest/task13-tip-step-policy-red.log; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build StageUnlockPolicy in stage-unlock.policy.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-02]
  - Story / criterion: US-CUS03-002 / see Tests first (criteria AC-US-CUS03-002-01 to 16 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-002-S01, TC-CUS03-002-S03. Unit test: each rule at its limit, one below and one above.
  - Files: source-code/backend/libs/learning/src/policies/stage-unlock.policy.ts; spec source-code/backend/libs/learning/src/policies/stage-unlock.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/policies/stage-unlock.policy.ts
  - Security: A01, A04 - AC-SEC-CUS-05-03, AC-SEC-CUS-05-06 - A locked stage is refused on a direct call; a failed setting or permission lookup refuses (fail closed)
  - Acceptance: Every test of this card passes (TC-CUS03-002-S01, TC-CUS03-002-S03). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageUnlockPolicy built: the first stage, each stage after a done one, a done stage for review, all when the order is off; a locked stage is refused on a direct call with the same 403 as a missing one and a refusal entry; a failed lookup refuses and shows no stage as open; S01 and S03 pass; red run first in jest/task14-stage-unlock-policy-red.log; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build NextStepPicker in next-step-picker.service.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-03]
  - Story / criterion: US-CUS03-002 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS03-002.
  - Files: source-code/backend/libs/learning/src/services/next-step-picker.service.ts; spec source-code/backend/libs/learning/src/services/next-step-picker.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/next-step-picker.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - NextStepPicker built: the first open stage, its first lesson with a tip not yet seen (a skipped tip is offered again) at the first such tip, none when every stage is done, a locked stage never picked (9 tests); red run first in jest/task15-next-step-picker-red.log; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build StageProgressService in stage-progress.service.ts (write the test first, then the code) (P0)  [ST-CUS03-002-BE-01]
  - Story / criterion: US-CUS03-002 / see Tests first (criteria AC-US-CUS03-002-01 to 16 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-002-J01, TC-CUS03-002-J02, TC-CUS03-002-J03, TC-CUS03-002-J04, TC-CUS03-002-J05, TC-CUS03-002-J06, TC-CUS03-002-J07, TC-CUS03-002-J08, TC-CUS03-002-J09, TC-CUS03-002-J10, TC-CUS03-002-J11, TC-CUS03-002-J12, TC-CUS03-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal; a rollback test (the second write fails and the first is undone). The service is the real class behind StageStatePort of EPIC-CUS-02, so it also passes the contract of that port. The P cases and S04 are HTTP cases and are written in Task 25.
  - Files: source-code/backend/libs/learning/src/services/stage-progress.service.ts; spec source-code/backend/libs/learning/src/services/stage-progress.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/stage-progress.service.ts
  - Security: A02, A07 - AC-SEC-CUS-05-05, AC-SEC-CUS-05-07 - Stage state carries no personal field; an idle session ends and the next programme call is refused (S04 in Task 25)
  - Acceptance: Every test of this card passes (TC-CUS03-002-J01, TC-CUS03-002-J02, TC-CUS03-002-J03, TC-CUS03-002-J04, TC-CUS03-002-J05, TC-CUS03-002-J06, TC-CUS03-002-J07, TC-CUS03-002-J08, TC-CUS03-002-J09, TC-CUS03-002-J10, TC-CUS03-002-J11, TC-CUS03-002-J12, TC-CUS03-002-S02). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StageProgressService built; later-phase module kept behind an optional kindOfPart stand-in; red run first in jest/task16-stage-progress-service-red.log; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build LessonProgressService in lesson-progress.service.ts (write the test first, then the code) (P0)  [ST-CUS03-004-BE-01]
  - Story / criterion: US-CUS03-004 / see Tests first (criteria AC-US-CUS03-004-01 to 14 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-004-J01, TC-CUS03-004-J02, TC-CUS03-004-J03, TC-CUS03-004-J04, TC-CUS03-004-J05, TC-CUS03-004-J06, TC-CUS03-004-J07, TC-CUS03-004-J08, TC-CUS03-004-J09, TC-CUS03-004-J10, TC-CUS03-004-S02, TC-CUS03-004-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal; a rollback test (the second write fails and the first is undone). The P cases are HTTP cases of API-PRG-04 and are written in Task 26 (with the S02 case over HTTP).
  - Files: source-code/backend/libs/learning/src/services/lesson-progress.service.ts; spec source-code/backend/libs/learning/src/services/lesson-progress.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/lesson-progress.service.ts
  - Security: A04 - AC-SEC-CUS-06-05, AC-SEC-CUS-06-06 - A repeated save has no second effect; a seen tip cannot be changed to an invalid state
  - Acceptance: Every test of this card passes (TC-CUS03-004-J01, TC-CUS03-004-J02, TC-CUS03-004-J03, TC-CUS03-004-J04, TC-CUS03-004-J05, TC-CUS03-004-J06, TC-CUS03-004-J07, TC-CUS03-004-J08, TC-CUS03-004-J09, TC-CUS03-004-J10, TC-CUS03-004-S02, TC-CUS03-004-S03). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - LessonProgressService built; LessonStepRules.applyStep widened (decision row 17); red run first in jest/task17-lesson-progress-service-red.log; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build VehicleModelSourcePort in vehicle-model-source.port.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-06]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS03-005.
  - Files: source-code/backend/libs/learning/src/ports/vehicle-model-source.port.ts; spec source-code/backend/libs/learning/src/ports/vehicle-model-source.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - VehicleModelSourcePort built; red run first in jest/task18-vehicle-model-source-port-red.log; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build InMemoryVehicleModelSource in vehicle-model-source.fakes.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-07]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS03-005.
  - Files: source-code/backend/libs/learning/src/ports/vehicle-model-source.fakes.ts; spec source-code/backend/libs/learning/src/ports/vehicle-model-source.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - InMemoryVehicleModelSource built; red run first in jest/task19-vehicle-model-source-fakes-red.log; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build VehicleModelCatalogue in vehicle-model-catalogue.service.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-05]
  - Story / criterion: US-CUS03-005 / see Tests first (criteria AC-US-CUS03-005-01 to 09 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.ts; spec source-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.ts
  - Security: A03 - AC-SEC-CUS-07-01 - A model id not in the tenant's list is refused and nothing is saved
  - Acceptance: Every test of this card passes (TC-CUS03-005-J01, TC-CUS03-005-J02, TC-CUS03-005-J03, TC-CUS03-005-J04, TC-CUS03-005-J05, TC-CUS03-005-J06, TC-CUS03-005-S01). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - VehicleModelCatalogue built; red run first in jest/task20-vehicle-model-catalogue-red.log; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build VehicleModelQueryDto in vehicle-model-query.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-02]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: Unit test: the schema accepts limit 1 to 100, cursor and search up to 50 characters and refuses any other field. No case id of its own: it carries US-CUS03-005.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-query.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - VehicleModelQueryDto built; red run first in jest/task21-vehicle-model-query-dto-red.log; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build VehicleModelResponseDto in vehicle-model-response.dto.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-03]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds exactly the listed fields (models, covered flag, next cursor) and nothing else. No case id of its own: it carries US-CUS03-005.
  - Files: source-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - VehicleModelResponseDto built; red run first in jest/task22-vehicle-model-response-dto-red.log; gate in test-results/security/task22-security-gate.md

- [ ] Task 23: Build VehicleModelTransformer in vehicle-model.transformer.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-04]
  - Story / criterion: US-CUS03-005 / see Tests first (criteria AC-US-CUS03-005-01 to 09 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-005-S02. Unit test: only the fields of the contract leave; a spy on the log lines shows the model only.
  - Files: source-code/backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/vehicle-model.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/transformer/vehicle-model.transformer.ts
  - Security: A02 - AC-SEC-CUS-07-02 - Only the model is returned or logged, no other personal field
  - Acceptance: Every test of this card passes (TC-CUS03-005-S02). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 24: Build VehicleModelController in vehicle-model.controller.ts (write the test first, then the code) (P0)  [ST-CUS03-005-BE-01]
  - Story / criterion: US-CUS03-005 / see Tests first (criteria AC-US-CUS03-005-01 to 09 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03, TC-CUS03-005-C05. Route test over HTTP with the real guards, filter, pipe, catalogue and transformer and in-memory stand-ins.
  - Files: source-code/backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/vehicle-model.controller.ts
  - Security: A04 - AC-SEC-CUS-07-03 - A page size or filter that is not allowed is refused
  - Acceptance: Every test of this card passes (TC-CUS03-005-P01, TC-CUS03-005-P02, TC-CUS03-005-P03, TC-CUS03-005-P04, TC-CUS03-005-P05, TC-CUS03-005-P06, TC-CUS03-005-S03, TC-CUS03-005-C05). The security test(s) of the card pass and the `@owasp` tags are in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 25: Build StageLockApiSpec in stage-lock.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-002-IN-01]
  - Story / criterion: US-CUS03-002 / see Tests first (criteria AC-US-CUS03-002-01 to 16 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-002-P01, TC-CUS03-002-P02, TC-CUS03-002-P03, TC-CUS03-002-P04, TC-CUS03-002-P05, TC-CUS03-002-P06, TC-CUS03-002-P07, TC-CUS03-002-P08, TC-CUS03-002-P09, TC-CUS03-002-P10, TC-CUS03-002-P11, TC-CUS03-002-P12, TC-CUS03-002-S04. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. It holds the P cases of the story (the progress route API-PRG-02 and the save route API-PRG-04 over HTTP with the real StageProgressService; API-PRG-03 and API-PRG-06 have no route yet, see the DECISIONS-LOG) and the S04 case (a session idle past its limit is refused).
  - Files: source-code/backend/tests/api/stage-lock.api.spec.ts (the spec is the file itself; shared helper `tests/api/` world files as needed)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/stage-lock.api.spec.ts
  - Acceptance: Every test of this card passes (TC-CUS03-002-P01, TC-CUS03-002-P02, TC-CUS03-002-P03, TC-CUS03-002-P04, TC-CUS03-002-P05, TC-CUS03-002-P06, TC-CUS03-002-P07, TC-CUS03-002-P08, TC-CUS03-002-P09, TC-CUS03-002-P10, TC-CUS03-002-P11, TC-CUS03-002-P12, TC-CUS03-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 26: Build ProgressRulesApiSpec in progress-rules.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-004-IN-01]
  - Story / criterion: US-CUS03-004 / see Tests first (criteria AC-US-CUS03-004-01 to 14 of the story, section 2 of PRD.md)
  - Tests first: Cases TC-CUS03-004-P01, TC-CUS03-004-P02, TC-CUS03-004-P03, TC-CUS03-004-P04, TC-CUS03-004-P05, TC-CUS03-004-P06, TC-CUS03-004-P07, TC-CUS03-004-P08, TC-CUS03-004-P09, TC-CUS03-004-P10. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. It holds the P cases of the story: the save route API-PRG-04 over HTTP with the real LessonProgressService and the real idempotency interceptor, and the double-tap case over HTTP.
  - Files: source-code/backend/tests/api/progress-rules.api.spec.ts (the spec is the file itself; shared helper `tests/api/` world files as needed)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/progress-rules.api.spec.ts
  - Acceptance: Every test of this card passes (TC-CUS03-004-P01, TC-CUS03-004-P02, TC-CUS03-004-P03, TC-CUS03-004-P04, TC-CUS03-004-P05, TC-CUS03-004-P06, TC-CUS03-004-P07, TC-CUS03-004-P08, TC-CUS03-004-P09, TC-CUS03-004-P10). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

- [ ] Task 27: Build VehicleModelApiSpec in vehicle-model.api.spec.ts (write the test first, then the code) (P0)  [ST-CUS03-005-IN-01]
  - Story / criterion: US-CUS03-005 / supporting (no criterion of its own)
  - Tests first: This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. It walks the happy case of API-PRG-05 and each refusal (no token 401, no right 403, another tenant, bad input 422) and checks that no mobile number, name or internal id appears in any answer.
  - Files: source-code/backend/tests/api/vehicle-model.api.spec.ts (the spec is the file itself; shared helper `tests/api/` world files as needed)
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/tests/api/vehicle-model.api.spec.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.

## Closing

- [ ] Task 28: Regression and close: re-run the baseline set plus the new tests (the 68 new test cases of the three stories: 11 `S` tests, 28 J, 28 P and 1 C case, plus the unit tests of the 27 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; run the full back-end suite twice and save the log of any failure; write `test-results/summary.md`, the S13 rows of `docs/releases/R7/RELEASE.md` and the module test-results index (P0)  [CLOSE]
  - Story / criterion: US-CUS03-002, 004, 005
  - Tests first: none; the run is the test
  - Files: `docs/releases/R7/sprints/S13/test-results/summary.md`, `docs/releases/R7/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2814 backend and the 852 front-end tests of S01 to S12) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the three stories show their results (11 `S` tests: 002: 4, 004: 4, 005: 3); the project shows 162 + 11 = 173 `S` tests; the structure allow-list is empty; the full back-end suite is run twice. The release gate of R7 is S14's task. Pipeline steps are not marked done.
