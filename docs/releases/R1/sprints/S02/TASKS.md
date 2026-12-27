# TASKS · Sprint S02 · Release R1 (foundation: platform security classes, part 2)

Made by `/prd` (skill prd-from-lld) from the sub-task documents of US-PLT01-014, US-PLT01-016 and US-PLT01-015. Order: Task 0 baseline, then the stories (014, 016, 015; the three are leaves and call no class of each other), then the regression and close, then the release gate (S02 closes release R1). Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R1/sprints/S02/test-results/` (`jest/` holds the Vitest unit and API results of the back end, `security/` the `S` tests and the security gate notes, `regression/` the baseline and closing runs). The release gate goes to `docs/releases/R1/test-results/regression/<date>_release/`.

- [x] Task 0: Baseline: run every test of the earlier sprint (S01: 170 tests, of which 9 are security `S` tests, `npm test` and `npm run test:e2e` in `source-code/backend`, plus `npm run lint:structure`) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 170 of S01 (9 `S` tests: TC-PLT01-011-S01 to S04, TC-PLT01-013-S01 to S03, TC-PLT01-007-S01 and S02)
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass.
  - Completed: 2026-12-27 - npm test 28 files / 170 tests, npm run test:e2e 1 test, lint:structure pass, 0 skipped; baseline equals the S01 closing run; saved in test-results/regression/2026-12-27_baseline/

## US-PLT01-014 · Platform starts only with valid secure settings and runs with encryption and least rights

- [x] Task 1: Write the placeholder of each security test of the story (TC-PLT01-014-S01, TC-PLT01-014-S02, TC-PLT01-014-S03, TC-PLT01-014-S04, TC-PLT01-014-S05, TC-PLT01-014-S06) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-014-IN-05, step 0]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-01, AC-US-PLT01-014-02, AC-US-PLT01-014-03, AC-US-PLT01-014-04, AC-US-PLT01-014-05, AC-US-PLT01-014-06
  - Tests first: TC-PLT01-014-S01, TC-PLT01-014-S02, TC-PLT01-014-S03, TC-PLT01-014-S04, TC-PLT01-014-S05, TC-PLT01-014-S06 (placeholders)
  - Files: the security test file of the story under `source-code/backend/tests/api/` (as in S01: `plt01-014-<topic>.security.spec.ts`)
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-014-secure-start.security.spec.ts; all six fail with 'not built' (red); log in test-results/security/task1-placeholders-red.log. The default suite is red from here until the 014 cards are built; the structure check passes.

- [x] Task 2: Build SecurityConfig in security.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-01]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-06 (AC-SEC-PLT-33)
  - Tests first: TC-PLT01-014-S06 · security.spec.ts
  - Files: backend/config/security.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/security.ts
  - Security: A05 · AC-SEC-PLT-33 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S06
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-33), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecurityConfig built in config/security.ts with its spec (32 tests green, TC-PLT01-014-S06); no number or flag in the code (the spec scans the file); @status built, @owasp A05 AC-SEC-PLT-33; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build EnvSchema in env.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-02]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-04, AC-US-PLT01-014-06 (AC-SEC-PLT-31, AC-SEC-PLT-33)
  - Tests first: TC-PLT01-014-S04, TC-PLT01-014-S06 · env.spec.ts
  - Files: backend/config/env.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/env.ts
  - Security: A05 · AC-SEC-PLT-31 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S04
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-31), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - EnvSchema built in config/env.ts with its spec (17 tests green, TC-PLT01-014-S04 and S06) and config/settings.example.env (placeholders only; the spec parses it with EnvSchema and SecurityConfig); @status built, @owasp A05 AC-SEC-PLT-31; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build DatabaseTlsConfig in database.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-03]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-01 (AC-SEC-PLT-06)
  - Tests first: TC-PLT01-014-S01 · database.spec.ts
  - Files: backend/config/database.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/database.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - DatabaseTlsConfig built in config/database.ts with its spec (6 tests green, TC-PLT01-014-S01 database part); @status built; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build StartupCheck in startup-check.service.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-04]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-06, AC-US-PLT01-014-03 (AC-SEC-PLT-33, AC-SEC-PLT-29)
  - Tests first: TC-PLT01-014-S06, TC-PLT01-014-S03 · startup-check.service.spec.ts
  - Files: backend/libs/core/src/services/startup-check.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/startup-check.service.ts
  - Security: A05 · AC-SEC-PLT-29 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S03
  - Depends on: ST-PLT01-014-BE-02 (EnvSchema.parse)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-29), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - StartupCheck built in libs/core/src/services/startup-check.service.ts with its spec (23 tests green, TC-PLT01-014-S03 and S06 unit parts); @status built, @owasp A05 AC-SEC-PLT-29 in the class block; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build SecureBootstrap in secure-bootstrap.service.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-05]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-01, AC-US-PLT01-014-03 (AC-SEC-PLT-06, AC-SEC-PLT-29)
  - Tests first: TC-PLT01-014-S01, TC-PLT01-014-S03 · secure-bootstrap.service.spec.ts
  - Files: backend/libs/core/src/services/secure-bootstrap.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/secure-bootstrap.service.ts
  - Security: A02 · AC-SEC-PLT-06 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-06), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecureBootstrap built in libs/core/src/services/secure-bootstrap.service.ts with its spec (14 tests green, TC-PLT01-014-S01 and S03 unit parts); @status built, @owasp A02 AC-SEC-PLT-06 in the class block; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build ConfigInvalidException in config-invalid.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-014-BE-06]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-06 (AC-SEC-PLT-33)
  - Tests first: TC-PLT01-014-S06 · config-invalid.exception.spec.ts
  - Files: backend/libs/core/src/errors/config-invalid.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/config-invalid.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ConfigInvalidException built in libs/core/src/errors/config-invalid.exception.ts with its spec (3 tests green, TC-PLT01-014-S06 unit part); done before Task 2 because SecurityConfig and EnvSchema throw it (decision log); @status built; gate in test-results/security/task7-security-gate.md (Semgrep not run, L-38)

- [x] Task 8: Build TlsBaseline in edge-tls.tf (write the test first, then the code) (P0)  [ST-PLT01-014-IN-01]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-01 (AC-SEC-PLT-06)
  - Tests first: TC-PLT01-014-S01 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: infra/terraform/edge-tls.tf
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/edge-tls.tf
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TlsBaseline built in source-code/infra/terraform/edge-tls.tf with its spec (6 tests green, TC-PLT01-014-S01 edge part; terraform validate/plan NOT run, no Terraform binary); @status built; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build EncryptionBaseline in encryption.tf (write the test first, then the code) (P0)  [ST-PLT01-014-IN-02]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-02 (AC-SEC-PLT-07)
  - Tests first: TC-PLT01-014-S02 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: infra/terraform/encryption.tf
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/encryption.tf
  - Security: A02 · AC-SEC-PLT-07 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S02
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-07), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - EncryptionBaseline built in source-code/infra/terraform/encryption.tf with its spec (7 tests green, TC-PLT01-014-S02; terraform validate/plan NOT run); @status built, @owasp A02 AC-SEC-PLT-07; gate in test-results/security/task9-security-gate.md. Open point: the database resource itself is not in R1, it takes the key from the output data_key_arn

- [x] Task 10: Build LeastPrivilegeRoles in task-roles.tf (write the test first, then the code) (P0)  [ST-PLT01-014-IN-03]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-05 (AC-SEC-PLT-32)
  - Tests first: TC-PLT01-014-S05 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: infra/terraform/task-roles.tf
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/task-roles.tf
  - Security: A05 · AC-SEC-PLT-32 · new (built in this story; no platform class to reuse) · test TC-PLT01-014-S05
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-32), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - LeastPrivilegeRoles built in source-code/infra/terraform/task-roles.tf with its spec (7 tests green, TC-PLT01-014-S05 cloud-rights part; terraform validate/plan NOT run); @status built, @owasp A05 AC-SEC-PLT-32; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build ContainerBaseline in Dockerfile.base (write the test first, then the code) (P0)  [ST-PLT01-014-IN-04]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-05 (AC-SEC-PLT-32)
  - Tests first: TC-PLT01-014-S05 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: docker/Dockerfile.base
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docker/Dockerfile.base
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ContainerBaseline built in source-code/docker/Dockerfile.base with its spec (tests/infra/dockerfile-base.spec.ts, 6 tests green, TC-PLT01-014-S05 container part; Docker NOT run, no binary); @status built; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build EnvironmentChecklist in check-environment.cjs (write the test first, then the code) (P0)  [ST-PLT01-014-IN-05]
  - Story / criterion: US-PLT01-014 / AC-US-PLT01-014-03, AC-US-PLT01-014-04 (AC-SEC-PLT-29, AC-SEC-PLT-31)
  - Tests first: TC-PLT01-014-S03, TC-PLT01-014-S04 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/check-environment.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-environment.cjs
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-014-S01, TC-PLT01-014-S02, TC-PLT01-014-S03, TC-PLT01-014-S04, TC-PLT01-014-S05, TC-PLT01-014-S06) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - EnvironmentChecklist built in source-code/backend/scripts/security-gates/check-environment.cjs with its spec (17 tests green); the six S tests of US-PLT01-014 are real and green (tests/api/plt01-014-secure-start.security.spec.ts, 6 tests); @status built, no default credential or production value (repository scan passes on source-code); results in test-results/security/ (plt01-014-S01-S06-green.log, task12-security-gate.md)

## US-PLT01-016 · Platform calls outside systems only at configured addresses and fails safely when they are slow

- [x] Task 13: Write the placeholder of each security test of the story (TC-PLT01-016-S01, TC-PLT01-016-S02, TC-PLT01-016-S03) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-016-IN-01, step 0]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-01, AC-US-PLT01-016-02, AC-US-PLT01-016-03
  - Tests first: TC-PLT01-016-S01, TC-PLT01-016-S02, TC-PLT01-016-S03 (placeholders)
  - Files: the security test file of the story under `source-code/backend/tests/api/` (as in S01: `plt01-016-<topic>.security.spec.ts`)
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-016-outside-calls.security.spec.ts; all three fail with 'not built' (red); log in test-results/security/task13-placeholders-red.log. The default suite is red from here until the 016 cards are built; the structure check passes.

- [x] Task 14: Build AddressAllowList in address-allow-list.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-02]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-01 (AC-SEC-PLT-60)
  - Tests first: TC-PLT01-016-S01 · address-allow-list.policy.spec.ts
  - Files: backend/libs/messaging/src/policies/address-allow-list.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/address-allow-list.policy.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AddressAllowList built in libs/messaging/src/policies/address-allow-list.policy.ts with its spec (22 tests green, TC-PLT01-016-S01 unit part); @status built; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build OutsideAddresses in outside-addresses.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-03]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-01 (AC-SEC-PLT-60)
  - Tests first: TC-PLT01-016-S01 · outside-addresses.spec.ts
  - Files: backend/config/outside-addresses.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/outside-addresses.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutsideAddresses built in config/outside-addresses.ts with its spec (3 tests green, TC-PLT01-016-S01); @status built; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build RetryPolicy in retry.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-04]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-03 (AC-SEC-PLT-62)
  - Tests first: TC-PLT01-016-S03 · retry.policy.spec.ts
  - Files: backend/libs/messaging/src/policies/retry.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/retry.policy.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RetryPolicy built in libs/messaging/src/policies/retry.policy.ts with its spec (7 tests green, TC-PLT01-016-S03 retry part); SecurityConfig.retry() extended with SEC_BREAKER_FAILURES, SEC_BREAKER_OPEN_SECONDS and SEC_CALL_MAX_CONCURRENT (spec and example settings updated; all earlier config specs still green); @status built, @owasp A10 AC-SEC-PLT-62; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build CircuitBreaker in circuit-breaker.service.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-05]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-03 (AC-SEC-PLT-62)
  - Tests first: TC-PLT01-016-S03 · circuit-breaker.service.spec.ts
  - Files: backend/libs/messaging/src/services/circuit-breaker.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/circuit-breaker.service.ts
  - Security: A10 · AC-SEC-PLT-62 · new (built in this story; no platform class to reuse) · test TC-PLT01-016-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-62), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CircuitBreaker built in libs/messaging/src/services/circuit-breaker.service.ts with its spec (10 tests green, TC-PLT01-016-S03 breaker part); @status built, @owasp A10 AC-SEC-PLT-62 in the class block; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build ConcurrencyCap in concurrency-cap.service.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-06]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-03 (AC-SEC-PLT-62)
  - Tests first: TC-PLT01-016-S03 · concurrency-cap.service.spec.ts
  - Files: backend/libs/messaging/src/services/concurrency-cap.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/concurrency-cap.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ConcurrencyCap built in libs/messaging/src/services/concurrency-cap.service.ts with its spec (6 tests green, TC-PLT01-016-S03 cap part); @status built, @owasp A10 AC-SEC-PLT-62; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build OutsideCallClient in outside-call-client.service.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-01]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-02, AC-US-PLT01-016-03 (AC-SEC-PLT-61, AC-SEC-PLT-62)
  - Tests first: TC-PLT01-016-S02, TC-PLT01-016-S03 · outside-call-client.service.spec.ts
  - Files: backend/libs/messaging/src/services/outside-call-client.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outside-call-client.service.ts
  - Security: A10 · AC-SEC-PLT-61 · new (built in this story; no platform class to reuse) · test TC-PLT01-016-S02
  - Depends on: ST-PLT01-016-BE-02 (AddressAllowList.assertAllowed); ST-PLT01-016-BE-05 (CircuitBreaker.allow); ST-PLT01-016-BE-06 (ConcurrencyCap.acquire); ST-PLT01-016-BE-04 (RetryPolicy.nextDelay); ST-PLT01-016-BE-05 (CircuitBreaker.recordFailure)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-61), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutsideCallClient built in libs/messaging/src/services/outside-call-client.service.ts with its spec (15 tests green, TC-PLT01-016-S01, S02, S03 unit parts); built after Task 20; @status built, @owasp A10 AC-SEC-PLT-61 in the class block; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build OutsideCallFailedException in outside-call-failed.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-016-BE-07]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-02 (AC-SEC-PLT-61)
  - Tests first: TC-PLT01-016-S02 · outside-call-failed.exception.spec.ts
  - Files: backend/libs/messaging/src/errors/outside-call-failed.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/errors/outside-call-failed.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutsideCallFailedException built in libs/messaging/src/errors/outside-call-failed.exception.ts with its spec (6 tests green, TC-PLT01-016-S02); done before Task 19 because OutsideCallClient throws it (decision log); @status built; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build SemgrepOutsideCallRules in outside-call-rules.yml (write the test first, then the code) (P0)  [ST-PLT01-016-IN-01]
  - Story / criterion: US-PLT01-016 / AC-US-PLT01-016-01 (AC-SEC-PLT-60)
  - Tests first: TC-PLT01-016-S01 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: infra/semgrep/outside-call-rules.yml
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/outside-call-rules.yml
  - Security: A10 · AC-SEC-PLT-60 · new (built in this story; no platform class to reuse) · test TC-PLT01-016-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-60), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. All security tests of the story (TC-PLT01-016-S01, TC-PLT01-016-S02, TC-PLT01-016-S03) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SemgrepOutsideCallRules built in source-code/infra/semgrep/outside-call-rules.yml with its spec (5 tests green; Semgrep NOT run, decision L-38, so the same check was run by hand on the source and finds no direct outside call outside the client); the three S tests of US-PLT01-016 are real and green (tests/api/plt01-016-outside-calls.security.spec.ts, 3 tests); @status built, @owasp A10 AC-SEC-PLT-60; results in test-results/security/ (plt01-016-S01-S03-green.log, task21-security-gate.md)

## US-PLT01-015 · The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

- [x] Task 22: Write the placeholder of each security test of the story (TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05, TC-PLT01-015-S06, TC-PLT01-015-S07) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-015-IN-10, step 0]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-01, AC-US-PLT01-015-02, AC-US-PLT01-015-03, AC-US-PLT01-015-04, AC-US-PLT01-015-05, AC-US-PLT01-015-06, AC-US-PLT01-015-07
  - Tests first: TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05, TC-PLT01-015-S06, TC-PLT01-015-S07 (placeholders)
  - Files: the security test file of the story under `source-code/backend/tests/api/` (as in S01: `plt01-015-<topic>.security.spec.ts`)
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-015-pipeline-gates.security.spec.ts; all seven fail with 'not built' (red); log in test-results/security/task22-placeholders-red.log. The default suite is red from here until the 015 cards are built; the structure check passes.

- [x] Task 23: Build SecretScanRules in .gitleaks.toml (write the test first, then the code) (P0)  [ST-PLT01-015-IN-02]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-01 (AC-SEC-PLT-09)
  - Tests first: TC-PLT01-015-S01 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: .gitleaks.toml
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.gitleaks.toml
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecretScanRules built in source-code/.gitleaks.toml with its spec (tests/infra/gitleaks.toml.spec.ts, 6 tests green, TC-PLT01-015-S01 rules part; the gitleaks program was NOT run, no binary); @status built; gate in test-results/security/task23-security-gate.md

- [x] Task 24: Build ImageIgnoreRules in .dockerignore (write the test first, then the code) (P0)  [ST-PLT01-015-IN-03]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-01 (AC-SEC-PLT-09)
  - Tests first: TC-PLT01-015-S01 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: .dockerignore
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.dockerignore
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ImageIgnoreRules built in source-code/.dockerignore with its spec (tests/infra/dockerignore.spec.ts, 23 tests green, TC-PLT01-015-S01 image part; Docker NOT run); @status built; gate in test-results/security/task24-security-gate.md

- [x] Task 25: Build DependencyAudit in dependency-audit.cjs (write the test first, then the code) (P0)  [ST-PLT01-015-IN-04]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-02 (AC-SEC-PLT-34)
  - Tests first: TC-PLT01-015-S02 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/dependency-audit.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/dependency-audit.cjs
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - DependencyAudit built in source-code/backend/scripts/security-gates/dependency-audit.cjs with its spec (14 tests green, TC-PLT01-015-S02); @status built; gate in test-results/security/task25-security-gate.md

- [x] Task 26: Build AcceptedFindings in accepted-findings.json (write the test first, then the code) (P0)  [ST-PLT01-015-IN-05]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-02 (AC-SEC-PLT-34)
  - Tests first: TC-PLT01-015-S02 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/accepted-findings.json
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/accepted-findings.json
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AcceptedFindings built in source-code/backend/scripts/security-gates/accepted-findings.json with its spec (5 tests green, TC-PLT01-015-S02); the list is empty because the real audit of the production dependencies has no finding (real run saved in test-results/security/task26-dependency-audit-real-run.log: PASS); header tags are kept as keys (JSON has no comments); @status built; gate in test-results/security/task26-security-gate.md

- [x] Task 27: Build RegistryPolicy in .npmrc (write the test first, then the code) (P0)  [ST-PLT01-015-IN-06]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-03, AC-US-PLT01-015-05 (AC-SEC-PLT-35, AC-SEC-PLT-37)
  - Tests first: TC-PLT01-015-S03, TC-PLT01-015-S05 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: .npmrc
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/.npmrc
  - Security: A06 · AC-SEC-PLT-35 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S03
  - Security: A06 · AC-SEC-PLT-37 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S05
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-35; S test of AC-SEC-PLT-37), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RegistryPolicy built in source-code/backend/.npmrc with its spec (tests/infra/npmrc.spec.ts, 5 tests green, TC-PLT01-015-S03 and S05 parts); @status built, @owasp A06 AC-SEC-PLT-35 and AC-SEC-PLT-37; gate in test-results/security/task27-security-gate.md

- [x] Task 28: Build LockHashCheck in verify-lock-hashes.cjs (write the test first, then the code) (P0)  [ST-PLT01-015-IN-07]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-05 (AC-SEC-PLT-37)
  - Tests first: TC-PLT01-015-S05 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/verify-lock-hashes.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-lock-hashes.cjs
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - LockHashCheck built in source-code/backend/scripts/security-gates/verify-lock-hashes.cjs with its spec (16 tests green, TC-PLT01-015-S05; the real lock file passes); @status built; gate in test-results/security/task28-security-gate.md

- [x] Task 29: Build SbomWriter in sbom.cjs (write the test first, then the code) (P0)  [ST-PLT01-015-IN-08]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-04 (AC-SEC-PLT-36)
  - Tests first: TC-PLT01-015-S04 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/sbom.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/sbom.cjs
  - Security: A06 · AC-SEC-PLT-36 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S04
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-36), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SbomWriter built in source-code/backend/scripts/security-gates/sbom.cjs with its spec (7 tests green, TC-PLT01-015-S04; real lock file gives one component per package); @status built; gate in test-results/security/task29-security-gate.md

- [x] Task 30: Build BranchRulesCheck in verify-branch-rules.cjs (write the test first, then the code) (P0)  [ST-PLT01-015-IN-09]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-06, AC-US-PLT01-015-07 (AC-SEC-PLT-38, AC-SEC-PLT-48)
  - Tests first: TC-PLT01-015-S06, TC-PLT01-015-S07 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/verify-branch-rules.cjs
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-branch-rules.cjs
  - Security: A06 · AC-SEC-PLT-38 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S06
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-38), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - BranchRulesCheck built in source-code/backend/scripts/security-gates/verify-branch-rules.cjs with its spec (9 tests green, TC-PLT01-015-S06 and S07); @status built; gate in test-results/security/task30-security-gate.md

- [x] Task 31: Build PipelineGates in Jenkinsfile (write the test first, then the code) (P0)  [ST-PLT01-015-IN-01]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-01, AC-US-PLT01-015-02, AC-US-PLT01-015-07 (AC-SEC-PLT-09, AC-SEC-PLT-34, AC-SEC-PLT-48)
  - Tests first: TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S07 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: Jenkinsfile
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/Jenkinsfile
  - Security: A02 · AC-SEC-PLT-09 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S01
  - Security: A06 · AC-SEC-PLT-34 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S02
  - Security: A08 · AC-SEC-PLT-48 · new (built in this story; no platform class to reuse) · test TC-PLT01-015-S07
  - Depends on: ST-PLT01-015-IN-04 (DependencyAudit.run); ST-PLT01-015-IN-07 (LockHashCheck.run); ST-PLT01-015-IN-09 (BranchRulesCheck.run)
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-09; S test of AC-SEC-PLT-34; S test of AC-SEC-PLT-48), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PipelineGates built in source-code/Jenkinsfile with its spec (9 tests green, TC-PLT01-015-S01, S02, S07); @status built; gate in test-results/security/task31-security-gate.md; Jenkins and gitleaks not run

- [x] Task 32: Build UpdateSchedule in update-schedule.md (write the test first, then the code) (P0)  [ST-PLT01-015-IN-10]
  - Story / criterion: US-PLT01-015 / AC-US-PLT01-015-03 (AC-SEC-PLT-35)
  - Tests first: TC-PLT01-015-S03 · a spec that reads the file (no Terraform or Docker binary here; same way as S01)
  - Files: scripts/security-gates/update-schedule.md
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/update-schedule.md
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-015-S01, TC-PLT01-015-S02, TC-PLT01-015-S03, TC-PLT01-015-S04, TC-PLT01-015-S05, TC-PLT01-015-S06, TC-PLT01-015-S07) are real and saved under docs/releases/R&lt;n&gt;/sprints/S&lt;nn&gt;/test-results/security/. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - UpdateSchedule built in source-code/backend/scripts/security-gates/update-schedule.md; all 7 security tests of US-PLT01-015 (S01 to S07) are real in tests/api/plt01-015-pipeline-gates.security.spec.ts (13 tests green); log security/plt01-015-S01-S07-green.log; @status built

- [x] Task 33: Regression and close: re-run the baseline set plus the new tests (all `S` tests of the three stories included), save to `test-results/regression/<date>_closing/`, compare with the baseline, and write `test-results/summary.md` (P0)  [CLOSE]
  - Story / criterion: all stories of the sprint
  - Tests first: none; the run is the test
  - Files: `docs/releases/R1/sprints/S02/test-results/summary.md`
  - Acceptance: every baseline test case (the 170 of S01) still passes, none newly skipped, every new test passes (a skip must name the later story that owns it); the three stories show their `S` results (6 + 3 + 7 = 16); `INDEX.md` of module PLT is updated with the figures.
  - Completed: 2026-12-27 - Closing regression run: npm test 59 files / 501 tests pass (170 of S01 unchanged and passing, 0 skipped), e2e 1 of 1, structure pass, audit 0 vulnerabilities; S tests 16 of 16 (25 ids of R1 pass); summary.md written; INDEX.md and RELEASE.md rows updated

- [x] Task 34: Release gate of R1: run the regression of all earlier releases and of the sprints of R1 (S01 and S02), save to `docs/releases/R1/test-results/regression/<date>_release/`, and write the result into `docs/releases/R1/RELEASE.md` (P0)  [RELEASE-GATE]
  - Story / criterion: release R1 (all stories)
  - Tests first: none; the run is the test
  - Files: `docs/releases/R1/RELEASE.md`, `docs/releases/R1/test-results/regression/<date>_release/`
  - Acceptance: the whole suite is green and saved; RELEASE.md section 4 holds the figures (tests, `S` tests 25 of 25, structure, audit) and states 'ready for UAT / go' as a proposal. The go / no-go decision and the UAT week belong to the owner and are not written as decided. A failure blocks the UAT week until fixed or accepted in writing.
  - Completed: 2026-12-27 - Release gate run and saved in docs/releases/R1/test-results/regression/2026-12-27_release/: 59 files, 502 tests pass (0 failed, 0 skipped), e2e 1 of 1, lint:structure pass, npm audit 0 vulnerabilities, tsc 0 errors, dependency audit, lock hash check, environment check and log scan pass, SBOM written (387 components), S tests 25 of 25; RELEASE.md sections 4 and 5 written (proposed: go, owner decides; UAT week to be set)
