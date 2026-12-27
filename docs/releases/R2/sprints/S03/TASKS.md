# TASKS · Sprint S03 · Release R2 (foundation: platform security classes, part 3: access, tenancy, status, transaction, secrets, sessions, audit)

Made by `/prd` (skill prd-from-lld) from the sub-task documents of US-PLT01-001, 005, 006, 008, 010 and 012. These six stories need cards of each other (the owner accepted a long sprint), so the cards are in one **build order across the stories**, not story by story: a card comes after every card it calls, and the closing card of each story (the one that makes its `S` tests real) comes after all other cards of its story. The first task of each story writes the placeholders of its security tests and is placed just before the story's first card. Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R2/sprints/S03/test-results/` (`jest/` holds the Vitest unit and API results of the back end, `security/` the `S` tests and the security gate notes, `regression/` the baseline and closing runs). S03 does not close release R2 (S04 does), so there is no release gate task here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 and S02: 502 tests in 59 files, of which 25 are security `S` tests; `npm test` and `npm run test:e2e` in `source-code/backend`, plus `npm run lint:structure`) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 502 of S01 and S02 (25 `S` tests: TC-PLT01-011-S01 to S04, 013-S01 to S03, 007-S01 and S02, 014-S01 to S06, 016-S01 to S03, 015-S01 to S07)
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: `/prd` copied the pseudo-code `tests/api/route-inventory.spec.ts` (card ST-PLT01-001-BE-16), which has no test suite yet and so fails as a suite; it is excluded from the baseline run by name and the exclusion is recorded in the DECISIONS-LOG.
  - Completed: 2026-12-27 - npm test 59 files / 502 tests (route-inventory pseudo spec excluded by name, see DECISIONS-LOG), npm run test:e2e 1 test, lint:structure pass (5 B5 entries allow-listed), 0 skipped; baseline equals the R1 release run; saved in test-results/regression/2026-12-27_baseline/


## US-PLT01-001 · Platform refuses callers without the right, and keeps every tenant's records apart

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 1: Write the placeholder of each security test of the story (TC-PLT01-001-S01, TC-PLT01-001-S02, TC-PLT01-001-S03, TC-PLT01-001-S04, TC-PLT01-001-S05) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-001-BE-18, step 0]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01, AC-US-PLT01-001-02, AC-US-PLT01-001-03, AC-US-PLT01-001-04, AC-US-PLT01-001-05
  - Tests first: TC-PLT01-001-S01, TC-PLT01-001-S02, TC-PLT01-001-S03, TC-PLT01-001-S04, TC-PLT01-001-S05 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-001-access-and-tenancy.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-001-access-and-tenancy.security.spec.ts; all five fail with 'not built' (red); log in test-results/security/task1-placeholders-red.log. The default suite is red from here until the closing card of the story is built; the structure check passes.

- [x] Task 2: Build PublicRouteList in public-route-list.service.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-02]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01 (AC-SEC-PLT-01)
  - Tests first: TC-PLT01-001-S01; unit test public-route-list.service.spec.ts beside the class
  - Files: backend/libs/security/src/services/public-route-list.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/public-route-list.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PublicRouteList built in libs/security/src/services/public-route-list.service.ts with its spec (8 tests green, TC-PLT01-001-S01 unit part; red run first in jest/task2-public-route-list-red.log); closed by default; @status built; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build PublicRoutes in public-routes.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-03]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01 (AC-SEC-PLT-01)
  - Tests first: TC-PLT01-001-S01; unit test public-routes.spec.ts beside the class
  - Files: backend/config/public-routes.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/public-routes.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PublicRoutes built in config/public-routes.ts with its spec (4 tests green, TC-PLT01-001-S01 unit part); frozen and empty on purpose (decision in DECISIONS-LOG); @status built; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build PermissionResolver in permission-resolver.service.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-04]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-03, AC-US-PLT01-001-05 (AC-SEC-PLT-03, AC-SEC-PLT-05)
  - Tests first: TC-PLT01-001-S03, TC-PLT01-001-S05; unit test permission-resolver.service.spec.ts beside the class
  - Files: backend/libs/security/src/services/permission-resolver.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-resolver.service.ts
  - Security: A01 · AC-SEC-PLT-05 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-001-S05
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-05), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PermissionResolver built in libs/security/src/services/permission-resolver.service.ts with its spec (9 tests green, TC-PLT01-001-S03 and S05 unit parts); reads the rights on every request through a structural PermissionReader; @status built, @owasp A01 AC-SEC-PLT-05 in the class block; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build RequirePermission in require-permission.decorator.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-06]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-03 (AC-SEC-PLT-03)
  - Tests first: TC-PLT01-001-S03; unit test require-permission.decorator.spec.ts beside the class
  - Files: backend/libs/security/src/decorators/require-permission.decorator.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/decorators/require-permission.decorator.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RequirePermission built in libs/security/src/decorators/require-permission.decorator.ts with its spec (4 tests green, TC-PLT01-001-S03 unit part); a function with RequirePermission.forRoute (the pseudo-code class holds only forRoute); @status built; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build PermissionChangeRecorder in permission-change-recorder.service.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-07]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-05 (AC-SEC-PLT-05)
  - Tests first: TC-PLT01-001-S05; unit test permission-change-recorder.service.spec.ts beside the class
  - Files: backend/libs/security/src/services/permission-change-recorder.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-change-recorder.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PermissionChangeRecorder built in libs/security/src/services/permission-change-recorder.service.ts with its spec (4 tests green, TC-PLT01-001-S05 unit part); takes a structural audit sink (AuditWriter comes later in this sprint); @status built; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build TenantContextInterceptor in tenant-context.interceptor.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-08]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test tenant-context.interceptor.spec.ts beside the class
  - Files: backend/libs/security/src/interceptors/tenant-context.interceptor.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/tenant-context.interceptor.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantContextInterceptor built in libs/security/src/interceptors/tenant-context.interceptor.ts with its spec (5 tests green, TC-PLT01-001-S02 unit part); built after TenantContext (Task 8) and AccessDeniedException (Task 14), see DECISIONS-LOG; @status built; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build TenantContext in tenant-context.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-09]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test tenant-context.spec.ts beside the class
  - Files: backend/libs/database/src/tenant-context.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/tenant-context.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantContext built in libs/database/src/tenant-context.ts with its spec (7 tests green, TC-PLT01-001-S02 unit part); taken before Task 7 (the interceptor runs inside it); @status built; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build BaseModel in base.model.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-10]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test base.model.spec.ts beside the class
  - Files: backend/libs/database/src/models/base.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/base.model.ts
  - Security: A01 · AC-SEC-PLT-02 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-001-S02
  - Depends on: ST-PLT01-001-BE-09 (TenantContext.requireTenant)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-02), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - BaseModel built in libs/database/src/models/base.model.ts with its spec (9 tests green, TC-PLT01-001-S02 unit part); minimal WhereBuilder interface, no database package added; @status built, @owasp A01 AC-SEC-PLT-02 in the class block; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build RlsSession in rls-session.service.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-11]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test rls-session.service.spec.ts beside the class
  - Files: backend/libs/database/src/services/rls-session.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/rls-session.service.ts
  - Depends on: ST-PLT01-001-BE-09 (TenantContext.current)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RlsSession built in libs/database/src/services/rls-session.service.ts with its spec (5 tests green, TC-PLT01-001-S02 unit part); minimal SqlTransaction interface, no database package; @status built; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build TenantPolicyBuilder in tenant-policy.util.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-12]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test tenant-policy.util.spec.ts beside the class
  - Files: backend/libs/database/src/utils/tenant-policy.util.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/tenant-policy.util.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantPolicyBuilder built in libs/database/src/utils/tenant-policy.util.ts with its spec (8 tests green, TC-PLT01-001-S02 unit part); static statements/apply/remove; the SQL is only checked as text (no database here); @status built; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build RolePermissionReaderPort in role-permission-reader.port.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-13]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-03 (AC-SEC-PLT-03)
  - Tests first: TC-PLT01-001-S03; unit test role-permission-reader.port.spec.ts beside the class
  - Files: backend/libs/security/src/ports/role-permission-reader.port.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.port.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RolePermissionReaderPort built in libs/security/src/ports/role-permission-reader.port.ts with its spec (3 tests green, TC-PLT01-001-S03 unit part); an abstract class with no default rights; the real reader comes from the staff and access epic; @status built; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build InMemoryRolePermissionReader in role-permission-reader.fakes.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-14]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-03 (AC-SEC-PLT-03)
  - Tests first: TC-PLT01-001-S03; evidence is the pipeline or configuration check named in the story test plan, saved as a report
  - Files: backend/libs/security/src/ports/role-permission-reader.fakes.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.fakes.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - InMemoryRolePermissionReader built in libs/security/src/ports/role-permission-reader.fakes.ts with its spec (5 tests green, TC-PLT01-001-S03 unit part); @status built; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build AccessDeniedException in access-denied.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-15]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01 (AC-SEC-PLT-01)
  - Tests first: TC-PLT01-001-S01; unit test access-denied.exception.spec.ts beside the class
  - Files: backend/libs/security/src/errors/access-denied.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/access-denied.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AccessDeniedException built in libs/security/src/errors/access-denied.exception.ts with its spec (4 tests green, TC-PLT01-001-S01 unit part); taken before Task 7 (the interceptor and the guard throw it); @status built; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build RouteInventory in route-inventory.spec.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-16]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01 (AC-SEC-PLT-01)
  - Tests first: TC-PLT01-001-S01; evidence is the pipeline or configuration check named in the story test plan, saved as a report
  - Files: backend/tests/api/route-inventory.spec.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/api/route-inventory.spec.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RouteInventory built in tests/api/route-inventory.spec.ts (the spec file is the class: collect and assertGuardedOrPublic, plus 4 tests, all green, TC-PLT01-001-S01 unit part); red first: the copied pseudo-code had no suite (jest/task15-route-inventory-red.log); no controller exists yet so the 'every app' test passes with 0 routes; @status built; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build RbacMatrix in rbac-matrix.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-17]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-03 (AC-SEC-PLT-03)
  - Tests first: TC-PLT01-001-S03; unit test rbac-matrix.spec.ts beside the class
  - Files: backend/tests/rbac/rbac-matrix.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/rbac/rbac-matrix.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RbacMatrix built in tests/rbac/rbac-matrix.ts with its spec tests/rbac/rbac-matrix.spec.ts (4 tests green, TC-PLT01-001-S03 unit part); the API call in the spec is a stand-in built from PermissionResolver (RouteGuard is built later and the story's S03 test uses it); @status built; gate in test-results/security/task16-security-gate.md


## US-PLT01-005 · Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 17: Write the placeholder of each security test of the story (TC-PLT01-005-S01, TC-PLT01-005-S02, TC-PLT01-005-S03) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-005-IN-02, step 0]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-01, AC-US-PLT01-005-02, AC-US-PLT01-005-03
  - Tests first: TC-PLT01-005-S01, TC-PLT01-005-S02, TC-PLT01-005-S03 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-005-status-and-repeat.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-005-status-and-repeat.security.spec.ts; all three fail with 'not built' (red); log in test-results/security/task17-placeholders-red.log

- [x] Task 18: Build StatusTransitionPolicy in status-transition.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-01]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-01 (AC-SEC-PLT-20)
  - Tests first: TC-PLT01-005-S01; unit test status-transition.policy.spec.ts beside the class
  - Files: backend/libs/core/src/policies/status-transition.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/policies/status-transition.policy.ts
  - Security: A04 · AC-SEC-PLT-20 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-005-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-20), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - StatusTransitionPolicy built in libs/core/src/policies/status-transition.policy.ts with its spec (7 tests green, TC-PLT01-005-S01 unit part); @status built, @owasp A04 AC-SEC-PLT-20 in the class block; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build TransitionTable in transition-table.interface.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-02]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-01 (AC-SEC-PLT-20)
  - Tests first: TC-PLT01-005-S01; unit test transition-table.interface.spec.ts beside the class
  - Files: backend/libs/core/src/interfaces/transition-table.interface.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interfaces/transition-table.interface.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TransitionTable built in libs/core/src/interfaces/transition-table.interface.ts with its spec (5 tests green, TC-PLT01-005-S01 unit part); an interface plus defineTransitionTable (checks and freezes); taken before Task 18; @status built; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build IdempotencyRecordRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-04]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-02 (AC-SEC-PLT-21)
  - Tests first: TC-PLT01-005-S02; unit test contract.spec.ts beside the class
  - Files: backend/libs/core/src/repositories/idempotency-record/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/repositories/idempotency-record/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - IdempotencyRecordRepository built in libs/core/src/repositories/idempotency-record/ (contract.ts, database.ts, index.ts, in-memory.fakes.ts) with contract.spec.ts and database.spec.ts (12 tests green, TC-PLT01-005-S02 unit part); a minimal SqlRunner interface was added to libs/database (no database package); the B5 allow-list entry was removed; @status built; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build IdempotencyInterceptor in idempotency.interceptor.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-03]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-02 (AC-SEC-PLT-21)
  - Tests first: TC-PLT01-005-S02; unit test idempotency.interceptor.spec.ts beside the class
  - Files: backend/libs/core/src/interceptors/idempotency.interceptor.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/interceptors/idempotency.interceptor.ts
  - Security: A04 · AC-SEC-PLT-21 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-005-S02
  - Depends on: ST-PLT01-005-BE-04 (IdempotencyRecordRepository.find); ST-PLT01-005-BE-04 (IdempotencyRecordRepository.save)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-21), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - IdempotencyInterceptor built in libs/core/src/interceptors/idempotency.interceptor.ts with its spec (9 tests green, TC-PLT01-005-S02 unit part, includes the 23:00 clock case); the first answer is kept through a ResultBodyStore port (fake in the spec); the in-flight lock is in this process (see DECISIONS-LOG); @status built, @owasp A04 AC-SEC-PLT-21 in the class block; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build IdempotencyRecord in idempotency-record.model.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-05]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-02 (AC-SEC-PLT-21)
  - Tests first: TC-PLT01-005-S02; unit test idempotency-record.model.spec.ts beside the class
  - Files: backend/libs/core/src/models/idempotency-record.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/models/idempotency-record.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - IdempotencyRecord built in libs/core/src/models/idempotency-record.model.ts with its spec (6 tests green, TC-PLT01-005-S02 unit part); extends BaseModel; taken before Tasks 20 and 21 (the repository and the interceptor use it); @status built; gate in test-results/security/task22-security-gate.md

- [x] Task 23: Build IllegalTransitionException in illegal-transition.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-06]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-01 (AC-SEC-PLT-20)
  - Tests first: TC-PLT01-005-S01; unit test illegal-transition.exception.spec.ts beside the class
  - Files: backend/libs/core/src/errors/illegal-transition.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/illegal-transition.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - IllegalTransitionException built in libs/core/src/errors/illegal-transition.exception.ts with its spec (3 tests green, TC-PLT01-005-S01 unit part); taken before Task 18 (the policy throws it); @status built; gate in test-results/security/task23-security-gate.md

- [x] Task 24: Build CreateIdempotencyRecordMigration in YYYYMMDDHHmm_create_idempotency_record.ts (write the test first, then the code) (P0)  [ST-PLT01-005-BE-07]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-02 (AC-SEC-PLT-21)
  - Tests first: TC-PLT01-005-S02; unit test YYYYMMDDHHmm_create_idempotency_record.spec.ts beside the class
  - Files: backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_idempotency_record.ts
  - Depends on: ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateIdempotencyRecordMigration built in migrations/YYYYMMDDHHmm_create_idempotency_record.ts with its spec (6 tests green, TC-PLT01-005-S02 unit part); the file keeps the name the LLD gives (see DECISIONS-LOG); SQL is read as text, no database was run; @status built; gate in test-results/security/task24-security-gate.md

- [x] Task 25: Build ThreatNoteTemplate in THREAT-NOTE-TEMPLATE.md (write the test first, then the code) (P0)  [ST-PLT01-005-IN-01]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-03 (AC-SEC-PLT-23)
  - Tests first: TC-PLT01-005-S03; evidence is the pipeline or configuration check named in the story test plan, saved as a report
  - Files: docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md
  - Security: A04 · AC-SEC-PLT-23 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-005-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-23), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ThreatNoteTemplate built in docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md (written from the pseudo-code at the path the card names; the copy tool does not copy .md files) with its spec tests/docs/threat-note-template.md.spec.ts (6 tests green, TC-PLT01-005-S03 unit part); @status built; gate in test-results/security/task25-security-gate.md

- [x] Task 26: Build ThreatNoteCheck in check-threat-notes.cjs (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-005-IN-02]
  - Story / criterion: US-PLT01-005 / AC-US-PLT01-005-03 (AC-SEC-PLT-23)
  - Tests first: TC-PLT01-005-S03; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first
  - Files: scripts/security-gates/check-threat-notes.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-threat-notes.cjs
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-005-S01, TC-PLT01-005-S02, TC-PLT01-005-S03) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ThreatNoteCheck built in source-code/backend/scripts/security-gates/check-threat-notes.cjs (written from the pseudo-code at the path the card names) with its spec (12 tests green) and the three security tests of US-PLT01-005 made real in tests/api/plt01-005-status-and-repeat.security.spec.ts (S01 to S03 green, 3 tests); log security/plt01-005-S01-S03-green.log; @status built; gate in test-results/security/task26-security-gate.md


## US-PLT01-006 · Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 27: Write the placeholder of each security test of the story (TC-PLT01-006-S01, TC-PLT01-006-S02) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-006-BE-08, step 0]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-01, AC-US-PLT01-006-02
  - Tests first: TC-PLT01-006-S01, TC-PLT01-006-S02 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-006-all-or-nothing.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-006-all-or-nothing.security.spec.ts; both fail with 'not built' (red); log in test-results/security/task27-placeholders-red.log

- [x] Task 28: Build TransactionHelper in transaction-helper.service.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-01]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-01, AC-US-PLT01-006-02 (AC-SEC-PLT-25, AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S01, TC-PLT01-006-S02; unit test transaction-helper.service.spec.ts beside the class
  - Files: backend/libs/database/src/services/transaction-helper.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/transaction-helper.service.ts
  - Security: A04 · AC-SEC-PLT-25 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-006-S01
  - Security: A04 · AC-SEC-PLT-26 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-006-S02
  - Depends on: ST-PLT01-001-BE-11 (RlsSession.bind)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-25; S test of AC-SEC-PLT-26), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TransactionHelper built in libs/database/src/services/transaction-helper.service.ts with its spec (10 tests green, TC-PLT01-006-S01 and S02 unit parts; the failing-second-write rollback test is in it); minimal TransactionRunner interface, no database package; @status built, @owasp A04 AC-SEC-PLT-25 and AC-SEC-PLT-26 in the class block; gate in test-results/security/task28-security-gate.md

- [x] Task 29: Build OutboxWriter in outbox-writer.service.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-02]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test outbox-writer.service.spec.ts beside the class
  - Files: backend/libs/database/src/services/outbox-writer.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/outbox-writer.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutboxWriter built in libs/database/src/services/outbox-writer.service.ts with its spec (4 tests green, TC-PLT01-006-S02 unit part); @status built; gate in test-results/security/task29-security-gate.md

- [x] Task 30: Build OutboxEntry in outbox-entry.model.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-03]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test outbox-entry.model.spec.ts beside the class
  - Files: backend/libs/database/src/models/outbox-entry.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/outbox-entry.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutboxEntry built in libs/database/src/models/outbox-entry.model.ts with its spec (5 tests green, TC-PLT01-006-S02 unit part); taken before Tasks 31 and 29; @status built; gate in test-results/security/task30-security-gate.md

- [x] Task 31: Build OutboxEntryRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-04]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test contract.spec.ts beside the class
  - Files: backend/libs/database/src/repositories/outbox-entry/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/repositories/outbox-entry/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutboxEntryRepository built in libs/database/src/repositories/outbox-entry/ (contract.ts, database.ts, index.ts, in-memory.fakes.ts) with contract.spec.ts and database.spec.ts (13 tests green, TC-PLT01-006-S02 unit part); the B5 allow-list entry was removed; @status built; gate in test-results/security/task31-security-gate.md

- [x] Task 32: Build OutboxDispatcher in outbox-dispatcher.service.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-05]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test outbox-dispatcher.service.spec.ts beside the class
  - Files: backend/libs/messaging/src/services/outbox-dispatcher.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outbox-dispatcher.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutboxDispatcher built in libs/messaging/src/services/outbox-dispatcher.service.ts with its spec (6 tests green, TC-PLT01-006-S02 unit part); structural DispatchableEntry (messaging does not import database); @status built; gate in test-results/security/task32-security-gate.md

- [x] Task 33: Build OutboxProcessor in outbox.processor.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-06]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test outbox.processor.spec.ts beside the class
  - Files: backend/apps/background-worker/src/processors/outbox.processor.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/background-worker/src/processors/outbox.processor.ts
  - Depends on: ST-PLT01-006-BE-04 (OutboxEntryRepository.claimBatch); ST-PLT01-006-BE-05 (OutboxDispatcher.dispatch); ST-PLT01-016-BE-04 (RetryPolicy.nextDelay)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutboxProcessor built in apps/background-worker/src/processors/outbox.processor.ts with its spec (8 tests green, TC-PLT01-006-S02 unit part); batch size and lease come from the caller (configuration); @status built; gate in test-results/security/task33-security-gate.md

- [x] Task 34: Build ActionFailedException in action-failed.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-006-BE-07]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-01 (AC-SEC-PLT-25)
  - Tests first: TC-PLT01-006-S01; unit test action-failed.exception.spec.ts beside the class
  - Files: backend/libs/database/src/errors/action-failed.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/errors/action-failed.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ActionFailedException built in libs/database/src/errors/action-failed.exception.ts with its spec (4 tests green, TC-PLT01-006-S01 unit part); taken before Task 28 (TransactionHelper throws it); @status built; gate in test-results/security/task34-security-gate.md

- [x] Task 35: Build CreateOutboxEntryMigration in YYYYMMDDHHmm_create_outbox_entry.ts (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-006-BE-08]
  - Story / criterion: US-PLT01-006 / AC-US-PLT01-006-02 (AC-SEC-PLT-26)
  - Tests first: TC-PLT01-006-S02; unit test YYYYMMDDHHmm_create_outbox_entry.spec.ts beside the class; this card also writes the placeholders of all security tests of the story first
  - Files: backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_outbox_entry.ts
  - Depends on: ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-006-S01, TC-PLT01-006-S02) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateOutboxEntryMigration built in migrations/YYYYMMDDHHmm_create_outbox_entry.ts with its spec (4 tests green) and the two security tests of US-PLT01-006 made real in tests/api/plt01-006-all-or-nothing.security.spec.ts (S01 and S02 green, 2 tests; includes the mid-action read that cannot leave the old cache value, and a failing handler that is retried not dropped); log security/plt01-006-S01-S02-green.log; @status built; gate in test-results/security/task35-security-gate.md


## US-PLT01-008 · Platform stores secrets as salted hashes and makes every token from a secure random source

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 36: Write the placeholder of each security test of the story (TC-PLT01-008-S01, TC-PLT01-008-S02) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-008-IN-01, step 0]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01, AC-US-PLT01-008-02
  - Tests first: TC-PLT01-008-S01, TC-PLT01-008-S02 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-008-secrets-and-tokens.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-008-secrets-and-tokens.security.spec.ts; both fail with 'not built' (red); log in test-results/security/task36-placeholders-red.log

- [x] Task 37: Build SecureRandom in secure-random.service.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-01]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-02 (AC-SEC-PLT-12)
  - Tests first: TC-PLT01-008-S02; unit test secure-random.service.spec.ts beside the class
  - Files: backend/libs/common/src/services/secure-random.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/secure-random.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecureRandom built in libs/common/src/services/secure-random.service.ts with its spec (11 tests green, TC-PLT01-008-S02 unit part); node:crypto only, no new package; @status built; gate in test-results/security/task37-security-gate.md

- [x] Task 38: Build PasswordHasher in password-hasher.service.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-02]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test password-hasher.service.spec.ts beside the class
  - Files: backend/libs/common/src/services/password-hasher.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/password-hasher.service.ts
  - Security: A02 · AC-SEC-PLT-08 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-008-S01
  - Depends on: ST-PLT01-008-BE-01 (SecureRandom.bytes)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-08), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PasswordHasher built in libs/common/src/services/password-hasher.service.ts with its spec (11 tests green, TC-PLT01-008-S01 unit part); argon2id through node:crypto argon2Sync, no new package; @status built; gate in test-results/security/task38-security-gate.md

- [x] Task 39: Build KeyServicePort in key-service.port.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-04]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test key-service.port.spec.ts beside the class
  - Files: backend/libs/infrastructure/src/ports/key-service.port.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/key-service.port.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - KeyServicePort built in libs/infrastructure/src/ports/key-service.port.ts with its spec (3 tests green, TC-PLT01-008-S01 unit part); a bare port that rejects every call, same style as CachePort; @status built; gate in test-results/security/task39-security-gate.md

- [x] Task 40: Build TokenFactory in token-factory.service.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-03]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01, AC-US-PLT01-008-02 (AC-SEC-PLT-08, AC-SEC-PLT-12)
  - Tests first: TC-PLT01-008-S01, TC-PLT01-008-S02; unit test token-factory.service.spec.ts beside the class
  - Files: backend/libs/common/src/services/token-factory.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/token-factory.service.ts
  - Security: A02 · AC-SEC-PLT-12 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-008-S02
  - Depends on: ST-PLT01-008-BE-01 (SecureRandom.token); ST-PLT01-008-BE-04 (KeyServicePort.getKey)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-12), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TokenFactory built in libs/common/src/services/token-factory.service.ts with its spec (8 tests green, TC-PLT01-008-S01/S02 unit part); key provider is a minimal structural interface so common does not import infrastructure; @status built; gate in test-results/security/task40-security-gate.md

- [x] Task 41: Build KmsKeyServiceAdapter in kms-key-service.adapter.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-05]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test kms-key-service.adapter.spec.ts beside the class
  - Files: backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - KmsKeyServiceAdapter built in libs/infrastructure/src/adapters/kms-key-service.adapter.ts with its spec (7 tests green, TC-PLT01-008-S01 unit part); talks to the key service through a minimal KmsLike interface (no cloud package added); @status built; gate in test-results/security/task41-security-gate.md

- [x] Task 42: Build Credential in credential.model.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-06]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test credential.model.spec.ts beside the class
  - Files: backend/libs/identity/src/models/credential.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/credential.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - Credential built in libs/identity/src/models/credential.model.ts with its spec (8 tests green, TC-PLT01-008-S01 unit part); refuses any stored value that is not an argon2id or keyed token hash; toJSON hides the hash; @status built; gate in test-results/security/task42-security-gate.md

- [x] Task 43: Build CredentialRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-07]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/credential/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/credential/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CredentialRepository folder built in libs/identity/src/repositories/credential (contract, database, index, in-memory fake; 10 tests green, TC-PLT01-008-S01 unit part); allow-list entry removed; @status built; gate in test-results/security/task43-security-gate.md

- [x] Task 44: Build HashingFailedException in hashing-failed.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-08]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test hashing-failed.exception.spec.ts beside the class
  - Files: backend/libs/common/src/errors/hashing-failed.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/hashing-failed.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - HashingFailedException built in libs/common/src/errors/hashing-failed.exception.ts with its spec (3 tests green, TC-PLT01-008-S01 unit part); taken before Task 38 (PasswordHasher throws it); @status built; gate in test-results/security/task44-security-gate.md

- [x] Task 45: Build CreateCredentialMigration in YYYYMMDDHHmm_create_credential.ts (write the test first, then the code) (P0)  [ST-PLT01-008-BE-09]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-01 (AC-SEC-PLT-08)
  - Tests first: TC-PLT01-008-S01; unit test YYYYMMDDHHmm_create_credential.spec.ts beside the class
  - Files: backend/migrations/YYYYMMDDHHmm_create_credential.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_credential.ts
  - Depends on: ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateCredentialMigration built in migrations/YYYYMMDDHHmm_create_credential.ts with its spec (6 tests green, TC-PLT01-008-S01 unit part); SQL checked as text, no database run; @status built; gate in test-results/security/task45-security-gate.md

- [x] Task 46: Build SemgrepRandomRules in random-rules.yml (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-008-IN-01]
  - Story / criterion: US-PLT01-008 / AC-US-PLT01-008-02 (AC-SEC-PLT-12)
  - Tests first: TC-PLT01-008-S02; evidence is the pipeline or configuration check named in the story test plan, saved as a report; this card also writes the placeholders of all security tests of the story first
  - Files: infra/semgrep/random-rules.yml
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/random-rules.yml
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-008-S01, TC-PLT01-008-S02) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SemgrepRandomRules built in source-code/infra/semgrep/random-rules.yml with its spec (6 tests green, TC-PLT01-008-S02; Semgrep itself not run, decision L-38, same check made by hand); S01 and S02 of story 008 are real and green (2 tests, log security/plt01-008-S01-S02-green.log); @status built; gate in test-results/security/task46-security-gate.md


## US-PLT01-010 · Platform ends sessions on time, rotates refresh values and ends every session in one shared way

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 47: Write the placeholder of each security test of the story (TC-PLT01-010-S01, TC-PLT01-010-S02, TC-PLT01-010-S03, TC-PLT01-010-S04) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-010-BE-12, step 0]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01, AC-US-PLT01-010-02, AC-US-PLT01-010-03, AC-US-PLT01-010-04
  - Tests first: TC-PLT01-010-S01, TC-PLT01-010-S02, TC-PLT01-010-S03, TC-PLT01-010-S04 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-010-sessions.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-010-sessions.security.spec.ts; all fail with 'not built' (red); log in test-results/security/task47-placeholders-red.log

- [x] Task 48: Build AccessTokenService in access-token.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-01]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01 (AC-SEC-PLT-41)
  - Tests first: TC-PLT01-010-S01; unit test access-token.service.spec.ts beside the class
  - Files: backend/libs/core/src/services/access-token.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/access-token.service.ts
  - Security: A07 · AC-SEC-PLT-41 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-010-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-41), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AccessTokenService built in libs/core/src/services/access-token.service.ts with its spec (10 tests green, TC-PLT01-010-S01 unit part); signed token made with node:crypto HMAC-SHA256 (no jwt package added); audience-bound; every refusal is SessionExpiredException; @status built; gate in test-results/security/task48-security-gate.md

- [x] Task 49: Build SessionService in session.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-02]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01, AC-US-PLT01-010-02 (AC-SEC-PLT-41, AC-SEC-PLT-43)
  - Tests first: TC-PLT01-010-S01, TC-PLT01-010-S02; unit test session.service.spec.ts beside the class
  - Files: backend/libs/identity/src/services/session.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/session.service.ts
  - Security: A07 · AC-SEC-PLT-43 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-010-S02
  - Depends on: ST-PLT01-014-BE-01 (SecurityConfig.session)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-43), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionService built in libs/identity/src/services/session.service.ts with its spec (13 tests green, TC-PLT01-010-S01/S02 unit part); token makers and the session ender are minimal structural interfaces (identity cannot import core); sign-in ends the replaced family; idle/absolute refusal ends the session through the shared function; @status built; gate in test-results/security/task49-security-gate.md

- [x] Task 50: Build SessionRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-04]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-03, AC-US-PLT01-010-04 (AC-SEC-PLT-46, AC-SEC-PLT-47)
  - Tests first: TC-PLT01-010-S03, TC-PLT01-010-S04; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/session/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/session/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionRepository folder built in libs/identity/src/repositories/session (contract, database, index, in-memory fake; 18 tests green, TC-PLT01-010-S03/S04 unit part); FOR UPDATE lock on the refresh read; extra methods findById, touch, listExpired added for the cards that call it (see DECISIONS-LOG); allow-list entry removed; @status built; gate in test-results/security/task50-security-gate.md

- [x] Task 51: Build Session in session.model.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-05]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01 (AC-SEC-PLT-41)
  - Tests first: TC-PLT01-010-S01; unit test session.model.spec.ts beside the class
  - Files: backend/libs/identity/src/models/session.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/session.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - Session model built in libs/identity/src/models/session.model.ts with its spec (10 tests green, TC-PLT01-010-S01 unit part); limits compared on UTC instants (no local date arithmetic, 23:00 case tested); refresh hash hidden from JSON; @status built; gate in test-results/security/task51-security-gate.md

- [x] Task 52: Build SessionCookieWriter in session-cookie.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-07]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-02 (AC-SEC-PLT-43)
  - Tests first: TC-PLT01-010-S02; unit test session-cookie.service.spec.ts beside the class
  - Files: backend/libs/security/src/services/session-cookie.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/session-cookie.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionCookieWriter built in libs/security/src/services/session-cookie.service.ts with its spec (9 tests green, TC-PLT01-010-S02 unit part); flags from SecurityConfig.cookie(); weaker flags refused at construction (no http-only, same-site none, not secure unless local); @status built; gate in test-results/security/task52-security-gate.md

- [x] Task 53: Build SessionGuard in session.guard.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-08]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01 (AC-SEC-PLT-41)
  - Tests first: TC-PLT01-010-S01; unit test session.guard.spec.ts beside the class
  - Files: backend/libs/security/src/guards/session.guard.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/session.guard.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionGuard built in libs/security/src/guards/session.guard.ts with its spec (8 tests green, TC-PLT01-010-S01 unit part); checks token then session through the fail-closed runner; 401 for no/bad/old session, fail-closed refusal (CheckFailedException) when a check breaks; @status built; gate in test-results/security/task53-security-gate.md

- [x] Task 54: Build SessionCleanup in session-cleanup.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-09]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01, AC-US-PLT01-010-04 (AC-SEC-PLT-41, AC-SEC-PLT-47)
  - Tests first: TC-PLT01-010-S01, TC-PLT01-010-S04; unit test session-cleanup.service.spec.ts beside the class
  - Files: backend/apps/scheduler-job/src/services/session-cleanup.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/scheduler-job/src/services/session-cleanup.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionCleanup built in apps/scheduler-job/src/services/session-cleanup.service.ts with its spec (7 tests green, TC-PLT01-010-S01/S04 unit part); ends sessions tenant by tenant only through the shared end function; the tenant list and the tenant runner are minimal ports (tenant resolver PLT02-003 is planned for S05); @status built; gate in test-results/security/task54-security-gate.md

- [x] Task 55: Build SessionExpiredException in session-expired.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-10]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01 (AC-SEC-PLT-41)
  - Tests first: TC-PLT01-010-S01; unit test session-expired.exception.spec.ts beside the class
  - Files: backend/libs/identity/src/errors/session-expired.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/session-expired.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionExpiredException built in libs/identity/src/errors/session-expired.exception.ts with its spec (3 tests green, TC-PLT01-010-S01 unit part); built before SessionService, which throws it; @status built; gate in test-results/security/task55-security-gate.md

- [x] Task 56: Build RefreshReuseException in refresh-reuse.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-11]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-03 (AC-SEC-PLT-46)
  - Tests first: TC-PLT01-010-S03; unit test refresh-reuse.exception.spec.ts beside the class
  - Files: backend/libs/identity/src/errors/refresh-reuse.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/refresh-reuse.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RefreshReuseException built in libs/identity/src/errors/refresh-reuse.exception.ts with its spec (3 tests green, TC-PLT01-010-S03 unit part); same fixed text as SessionExpiredException so the answer does not reveal reuse; @status built; gate in test-results/security/task56-security-gate.md


## US-PLT01-012 · Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change

(First card of the story in the build order. Cards of this story may appear again later, after the cards they call in other stories.)

- [x] Task 57: Write the placeholder of each security test of the story (TC-PLT01-012-S01, TC-PLT01-012-S02) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-012-BE-10, step 0]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01, AC-US-PLT01-012-02
  - Tests first: TC-PLT01-012-S01, TC-PLT01-012-S02 (placeholders)
  - Files: `source-code/backend/tests/api/plt01-012-audit-trail.security.spec.ts`
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-012-audit-trail.security.spec.ts; all fail with 'not built' (red); log in test-results/security/task57-placeholders-red.log

- [x] Task 58: Build AuditContextBuilder in audit-context-builder.service.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-02]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-02 (AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S02; unit test audit-context-builder.service.spec.ts beside the class
  - Files: backend/libs/audit/src/services/audit-context-builder.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-context-builder.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditContextBuilder built in libs/audit/src/services/audit-context-builder.service.ts with its spec (6 tests green, TC-PLT01-012-S02 unit part); who and tenant only from request.caller or from explicit platform values; @status built; gate in test-results/security/task58-security-gate.md

- [x] Task 59: Build AuditInterceptor in audit.interceptor.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-03]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-02 (AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S02; unit test audit.interceptor.spec.ts beside the class
  - Files: backend/libs/audit/src/interceptors/audit.interceptor.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/interceptors/audit.interceptor.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditInterceptor built in libs/audit/src/interceptors/audit.interceptor.ts with its spec (8 tests green, TC-PLT01-012-S02 unit part); @Audited(action) decorator; entry in the route's transaction; refusal entry for 401/403, failure entry otherwise, original error kept; @status built; gate in test-results/security/task59-security-gate.md

- [x] Task 60: Build AuditChainHasher in audit-chain-hasher.service.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-04]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01 (AC-SEC-PLT-50)
  - Tests first: TC-PLT01-012-S01; unit test audit-chain-hasher.service.spec.ts beside the class
  - Files: backend/libs/audit/src/services/audit-chain-hasher.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-chain-hasher.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditChainHasher built in libs/audit/src/services/audit-chain-hasher.service.ts with its spec (6 tests green, TC-PLT01-012-S01 unit part); keyed HMAC-SHA256 over the previous hash and every field, key named audit-chain from the key service; @status built; gate in test-results/security/task60-security-gate.md

- [x] Task 61: Build AuditEntry in audit-entry.model.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-06]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-02 (AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S02; unit test audit-entry.model.spec.ts beside the class
  - Files: backend/libs/audit/src/models/audit-entry.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/models/audit-entry.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditEntry built in libs/audit/src/models/audit-entry.model.ts with its spec (5 tests green, TC-PLT01-012-S02 unit part); frozen after it is made; @status built; gate in test-results/security/task61-security-gate.md

- [x] Task 62: Build AuditEntryRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-07]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01, AC-US-PLT01-012-02 (AC-SEC-PLT-50, AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S01, TC-PLT01-012-S02; unit test contract.spec.ts beside the class
  - Files: backend/libs/audit/src/repositories/audit-entry/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/repositories/audit-entry/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditEntryRepository folder built in libs/audit/src/repositories/audit-entry (contract, database, index, in-memory fake; 11 tests green, TC-PLT01-012-S01/S02 unit part); append only, per-tenant advisory lock before reading the last entry; extra method last() added for the writer's time rule (see DECISIONS-LOG); last allow-list entry removed (list is empty); @status built; gate in test-results/security/task62-security-gate.md

- [x] Task 63: Build AuditWriter in audit-writer.service.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-01]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-02 (AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S02; unit test audit-writer.service.spec.ts beside the class
  - Files: backend/libs/audit/src/services/audit-writer.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-writer.service.ts
  - Security: A09 · AC-SEC-PLT-55 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-012-S02
  - Depends on: ST-PLT01-012-BE-02 (AuditContextBuilder.fromRequest); ST-PLT01-012-BE-04 (AuditChainHasher.link); ST-PLT01-012-BE-07 (AuditEntryRepository.append); ST-PLT01-011-BE-02 (LogMasker.mask)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-55), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditWriter built in libs/audit/src/services/audit-writer.service.ts with its spec (10 tests green, TC-PLT01-012-S02 unit part); entry in the action's transaction, text masked with LogMasker, every problem becomes AuditWriteFailedException; time kept strictly rising per tenant; @status built; gate in test-results/security/task63-security-gate.md


## Continued: US-PLT01-001

- [x] Task 64: Build RouteGuard in route.guard.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-01]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-01, AC-US-PLT01-001-03 (AC-SEC-PLT-01, AC-SEC-PLT-03)
  - Tests first: TC-PLT01-001-S01, TC-PLT01-001-S03; unit test route.guard.spec.ts beside the class
  - Files: backend/libs/security/src/guards/route.guard.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/route.guard.ts
  - Security: A01 · AC-SEC-PLT-01 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-001-S01
  - Security: A01 · AC-SEC-PLT-03 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-001-S03
  - Depends on: ST-PLT01-010-BE-01 (AccessTokenService.verify); ST-PLT01-001-BE-04 (PermissionResolver.resolve); ST-PLT01-007-BE-04 (FailClosedRunner.run); ST-PLT01-012-BE-01 (AuditWriter.recordRefusal); ST-PLT01-001-BE-02 (PublicRouteList.isPublic)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-01; S test of AC-SEC-PLT-03), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RouteGuard built in libs/security/src/guards/route.guard.ts with its spec (13 tests green, TC-PLT01-001-S01/S03/S05 unit part); closed by default, written public list, rights read on every request, refusal entry through AuditWriter.recordRefusal, fail closed through FailClosedRunner; sets request.caller; no or bad token is 401 without an entry (nobody is known to write it for); @status built; gate in test-results/security/task64-security-gate.md

- [x] Task 65: Build HolderPolicy in holder.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-001-BE-05]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-04 (AC-SEC-PLT-04)
  - Tests first: TC-PLT01-001-S04; unit test holder.policy.spec.ts beside the class
  - Files: backend/libs/security/src/policies/holder.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/policies/holder.policy.ts
  - Security: A01 · AC-SEC-PLT-04 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-001-S04
  - Depends on: ST-PLT01-012-BE-01 (AuditWriter.recordRefusal); ST-PLT01-005-BE-01 (StatusTransitionPolicy.assertAllowed)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-04), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - HolderPolicy built in libs/security/src/policies/holder.policy.ts with its spec (8 tests green, TC-PLT01-001-S04 unit part); only the named holder of the same tenant passes; a missing item and a wrong holder get the same answer and a refusal entry; the status step is checked with StatusTransitionPolicy; @status built; gate in test-results/security/task65-security-gate.md

- [x] Task 66: Build TenancyProbe in tenancy-probe.ts (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-001-BE-18]
  - Story / criterion: US-PLT01-001 / AC-US-PLT01-001-02 (AC-SEC-PLT-02)
  - Tests first: TC-PLT01-001-S02; unit test tenancy-probe.spec.ts beside the class; this card also writes the placeholders of all security tests of the story first
  - Files: backend/tests/tenancy/tenancy-probe.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-001-S01, TC-PLT01-001-S02, TC-PLT01-001-S03, TC-PLT01-001-S04, TC-PLT01-001-S05) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenancyProbe built in source-code/backend/tests/tenancy/tenancy-probe.ts with its spec (11 tests green, TC-PLT01-001-S02); S01-S05 of story 001 are real and green (5 tests, log security/plt01-001-S01-S05-green.log) using RouteGuard, RbacMatrix, TenancyProbe, HolderPolicy, PermissionChangeRecorder and the audit log; whole-project tsc now 0 errors; @status built; gate in test-results/security/task66-security-gate.md


## Continued: US-PLT01-010

- [x] Task 67: Build SessionEnd in session-end.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-06]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-04 (AC-SEC-PLT-47)
  - Tests first: TC-PLT01-010-S04; unit test session-end.service.spec.ts beside the class
  - Files: backend/libs/core/src/services/session-end.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/session-end.service.ts
  - Security: A07 · AC-SEC-PLT-47 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-010-S04
  - Depends on: ST-PLT01-010-BE-04 (SessionRepository.revokeFamily); ST-PLT01-012-BE-01 (AuditWriter.record); ST-PLT01-006-BE-01 (TransactionHelper.run)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-47), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SessionEnd built in libs/core/src/services/session-end.service.ts with its spec (9 tests green, TC-PLT01-010-S04 unit part); audit sink and transaction are minimal structural interfaces (AuditWriter is built later in this sprint); cookie clearing is returned as clearCookie for the sign-out handler; @status built; gate in test-results/security/task67-security-gate.md

- [x] Task 68: Build RefreshRotation in refresh-rotation.service.ts (write the test first, then the code) (P0)  [ST-PLT01-010-BE-03]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-03 (AC-SEC-PLT-46)
  - Tests first: TC-PLT01-010-S03; unit test refresh-rotation.service.spec.ts beside the class
  - Files: backend/libs/identity/src/services/refresh-rotation.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/refresh-rotation.service.ts
  - Security: A07 · AC-SEC-PLT-46 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-010-S03
  - Depends on: ST-PLT01-010-BE-04 (SessionRepository.lockByRefreshHash); ST-PLT01-008-BE-03 (TokenFactory.create); ST-PLT01-010-BE-01 (AccessTokenService.issue); ST-PLT01-010-BE-06 (SessionEnd.end)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-46), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RefreshRotation built in libs/identity/src/services/refresh-rotation.service.ts with its spec (9 tests green, TC-PLT01-010-S03 unit part); reuse ends the family and the refusal is thrown after the transaction so the ending is kept; two simultaneous requests: one wins, one is refused as reuse; @status built; gate in test-results/security/task68-security-gate.md

- [x] Task 69: Build CreateSessionMigration in YYYYMMDDHHmm_create_session.ts (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-010-BE-12]
  - Story / criterion: US-PLT01-010 / AC-US-PLT01-010-01, AC-US-PLT01-010-03 (AC-SEC-PLT-41, AC-SEC-PLT-46)
  - Tests first: TC-PLT01-010-S01, TC-PLT01-010-S03; unit test YYYYMMDDHHmm_create_session.spec.ts beside the class; this card also writes the placeholders of all security tests of the story first
  - Files: backend/migrations/YYYYMMDDHHmm_create_session.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_session.ts
  - Depends on: ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-010-S01, TC-PLT01-010-S02, TC-PLT01-010-S03, TC-PLT01-010-S04) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateSessionMigration built in migrations/YYYYMMDDHHmm_create_session.ts with its spec (7 tests green, TC-PLT01-010-S01/S03 unit part); SQL checked as text; S01-S04 of story 010 are real and green (4 tests, log security/plt01-010-S01-S04-green.log); @status built; gate in test-results/security/task69-security-gate.md


## Continued: US-PLT01-012

- [x] Task 70: Build AuditWriteFailedException in audit-write-failed.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-08]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-02 (AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S02; unit test audit-write-failed.exception.spec.ts beside the class
  - Files: backend/libs/audit/src/errors/audit-write-failed.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/errors/audit-write-failed.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditWriteFailedException built in libs/audit/src/errors/audit-write-failed.exception.ts with its spec (3 tests green, TC-PLT01-012-S02 unit part); taken before AuditWriter, which throws it; @status built; gate in test-results/security/task70-security-gate.md

- [x] Task 71: Build AuditChainCheck in audit-chain-check.service.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-09]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01 (AC-SEC-PLT-50)
  - Tests first: TC-PLT01-012-S01; unit test audit-chain-check.service.spec.ts beside the class
  - Files: backend/apps/scheduler-job/src/services/audit-chain-check.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/scheduler-job/src/services/audit-chain-check.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditChainCheck built in apps/scheduler-job/src/services/audit-chain-check.service.ts with its spec (6 tests green, TC-PLT01-012-S01 unit part); alarm names the tenant only; a check that cannot run is also an alarm; tenant list and tenant runner are minimal ports (PLT02-003 planned S05); @status built; gate in test-results/security/task71-security-gate.md

- [x] Task 72: Build AuditChainVerifier in audit-chain-verifier.service.ts (write the test first, then the code) (P0)  [ST-PLT01-012-BE-05]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01 (AC-SEC-PLT-50)
  - Tests first: TC-PLT01-012-S01; unit test audit-chain-verifier.service.spec.ts beside the class
  - Files: backend/libs/audit/src/services/audit-chain-verifier.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-chain-verifier.service.ts
  - Security: A08 · AC-SEC-PLT-50 · new (built in this story; no platform class to reuse; the cards that call a class of another story are listed under Depends on) · test TC-PLT01-012-S01
  - Depends on: ST-PLT01-012-BE-07 (AuditEntryRepository.range); ST-PLT01-012-BE-04 (AuditChainHasher.link); ST-PLT01-012-BE-09 (AuditChainCheck.run)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-50), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AuditChainVerifier built in libs/audit/src/services/audit-chain-verifier.service.ts with its spec (11 tests green, TC-PLT01-012-S01 unit part); finds a changed or removed entry (middle, first) and reports the first bad one; known limit logged: removing only the newest entries is not seen by the chain alone; @status built; gate in test-results/security/task72-security-gate.md

- [x] Task 73: Build CreateAuditEntryMigration in YYYYMMDDHHmm_create_audit_entry.ts (write the test first, then the code) and make the security tests of the story real (P0)  [ST-PLT01-012-BE-10]
  - Story / criterion: US-PLT01-012 / AC-US-PLT01-012-01, AC-US-PLT01-012-02 (AC-SEC-PLT-50, AC-SEC-PLT-55)
  - Tests first: TC-PLT01-012-S01, TC-PLT01-012-S02; unit test YYYYMMDDHHmm_create_audit_entry.spec.ts beside the class; this card also writes the placeholders of all security tests of the story first
  - Files: backend/migrations/YYYYMMDDHHmm_create_audit_entry.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_audit_entry.ts
  - Depends on: ST-PLT01-001-BE-12 (TenantPolicyBuilder.apply)
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-012-S01, TC-PLT01-012-S02) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateAuditEntryMigration built in migrations/YYYYMMDDHHmm_create_audit_entry.ts with its spec (7 tests green, TC-PLT01-012-S01/S02 unit part); append only by trigger (update, delete, truncate refused), unforkable chain (unique tenant + previous hash), tenant row-level policy; SQL checked as text, no database run; S01-S02 of story 012 are real and green (2 tests, log security/plt01-012-S01-S02-green.log); @status built; gate in test-results/security/task73-security-gate.md


## Regression and close

- [x] Task 74: Regression and close: re-run the baseline set plus the new tests (all `S` tests of the six stories included), save to `test-results/regression/<date>_closing/`, compare with the baseline, and write `test-results/summary.md` (P0)  [CLOSE]
  - Story / criterion: all stories of the sprint
  - Tests first: none; the run is the test
  - Files: `docs/releases/R2/sprints/S03/test-results/summary.md`
  - Acceptance: every baseline test case (the 502 of S01 and S02) still passes, none newly skipped, every new test passes (a skip must name the later story that owns it); the six stories show their `S` results (5 + 3 + 2 + 2 + 4 + 2 = 18); `INDEX.md` of module PLT is updated with the figures.
  - Completed: 2026-12-27 - Closing regression run: 137 files, 1007 tests pass, 0 skipped (502 earlier all present and passing, 505 new); e2e 1 pass; structure check pass; audit 0; tsc 0 errors; 18 of 18 S tests real and green; summary in test-results/summary.md; INDEX.md and RELEASE.md updated. HTML of the changed .md not re-rendered (render_md.py not found in this environment).
