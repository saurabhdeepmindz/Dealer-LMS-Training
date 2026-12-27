# TASKS · Sprint S05 · Release R3 (foundation, last sprint: staff sign-in strength and the tenant resolver)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-PLT01-009 and US-PLT02-003. The two stories do not call each other. The cards are in one **build order**: story US-PLT01-009 first, then US-PLT02-003; inside a story a card comes after every card it calls or throws (a model before its repository, a repository before the class that uses it, an exception before the class that throws it, the contract of a port before its stand-in), and the closing card of each story (the one that makes its `S` tests real) comes last for its story. The first task of each story writes the placeholders of its security tests (for US-PLT02-003 also the failing test pack) and is placed just before the story's first card. Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R3/sprints/S05/test-results/` (`jest/` holds the Vitest unit and API results, `security/` the `S` tests and the security gate notes, `regression/` the baseline and closing runs). S05 is the first sprint of release R3; the release gate of R3 belongs to S06, the sprint that closes the release.

Counts: 30 tasks = Task 0 baseline + 2 test-placeholder tasks + 26 card tasks (US-PLT01-009: 14, US-PLT02-003: 12) + closing regression (Task 29, with the first release regression of R3 in its summary).
- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S04: 1330 tests in 159 files, of which 56 are security `S` tests (52 in the back end, 4 in the front end); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end (72 tests), plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 1330 backend tests of S01 to S04 and 72 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S05 holds no spec; `tsc` shows errors only in the copied skeletons.
  - Completed: 2026-12-27 - npm test 159 files / 1330 tests, npm run test:e2e 1 test, front end 72 tests, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped; equals the S04 closing run; saved in test-results/regression/2026-12-27_baseline/ (tsc errors only in the copied pseudo-code skeletons, as at the start of S04)

## US-PLT01-009 · Platform locks an account after repeated failures and keeps staff passwords and the second step strong

- [x] Task 1: Write the placeholder of each security test of the story (TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S03, TC-PLT01-009-S04, TC-PLT01-009-S05) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-009-BE-14, step 0]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01 to AC-US-PLT01-009-05
  - Tests first: TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S03, TC-PLT01-009-S04, TC-PLT01-009-S05 (placeholders)
  - Files: source-code/backend/tests/api/plt01-009-staff-sign-in.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-009-staff-sign-in.security.spec.ts; all five fail with 'not built' (red); log in test-results/security/task1-placeholders-red.log. The default suite is red from here until the closing card of the story (Task 15) is built; the structure check passes.

- [x] Task 2: Build SignInAttemptState in sign-in-attempt-state.model.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-03]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01 (AC-SEC-PLT-39)
  - Tests first: TC-PLT01-009-S01; unit test sign-in-attempt-state.model.spec.ts beside the class
  - Files: backend/libs/identity/src/models/sign-in-attempt-state.model.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/sign-in-attempt-state.model.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SignInAttemptState built in libs/identity/src/models with its spec (TC-PLT01-009-S01 unit part); keeps only valid counts and dates, isLockedAt frees the account at the end moment; red run first in jest/task2-sign-in-attempt-state-model-red.log; @status built; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build SignInAttemptStateRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-02]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01 (AC-SEC-PLT-39)
  - Tests first: TC-PLT01-009-S01; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/sign-in-attempt-state/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SignInAttemptStateRepository folder built in libs/identity/src/repositories/sign-in-attempt-state (contract, database, index, in-memory fake; TC-PLT01-009-S01 unit part); the count is made in one insert-or-update statement and the lock is set at the limit; allow-list entry removed; red run first in jest/task3-sign-in-attempt-state-repository-red.log; @status built; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build LockoutPolicy in lockout.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-01]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01 (AC-SEC-PLT-39)
  - Tests first: TC-PLT01-009-S01; unit test lockout.policy.spec.ts beside the class
  - Files: backend/libs/identity/src/policies/lockout.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/lockout.policy.ts
  - Security: A07 · AC-SEC-PLT-39 · reuse AuditWriter, SecurityConfig.lockout (new class, built in this story) · test TC-PLT01-009-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-39), and `@owasp A07 AC-SEC-PLT-39` is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - LockoutPolicy built in libs/identity/src/policies with its spec (TC-PLT01-009-S01 unit part, 11 tests); lock at the stated limit for the stated time (numbers from SecurityConfig.lockout through a function), time-out and administrator unlock, one audit line each; 23:00 local clock case; red run first in jest/task4-lockout-policy-red.log; @status built, @owasp A07 AC-SEC-PLT-39; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build BreachedPasswordList in breached-password-list.service.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-05]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-04 (AC-SEC-PLT-44)
  - Tests first: TC-PLT01-009-S04; unit test breached-password-list.service.spec.ts beside the class
  - Files: backend/libs/identity/src/services/breached-password-list.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/breached-password-list.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - BreachedPasswordList built in libs/identity/src/services with its spec (TC-PLT01-009-S04 unit part, 6 tests); whole-password match, letter case ignored, comment and blank lines skipped; red run first in jest/task5-breached-password-list-red.log; @status built; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build PasswordHistoryRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-06]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-02 (AC-SEC-PLT-40)
  - Tests first: TC-PLT01-009-S02; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/password-history/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/password-history/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PasswordHistoryRepository folder built in libs/identity/src/repositories/password-history (contract, database, index, in-memory fake; 8 tests green, TC-PLT01-009-S02 unit part); hashes only, newest first, tenant and account filter, values as bindings; allow-list entry removed; red run first in jest/task6-password-history-repository-red.log; @status built; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build PasswordPolicy in password-policy.service.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-04]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-02, AC-US-PLT01-009-04 (AC-SEC-PLT-40, AC-SEC-PLT-44)
  - Tests first: TC-PLT01-009-S02, TC-PLT01-009-S04; unit test password-policy.service.spec.ts beside the class
  - Files: backend/libs/identity/src/services/password-policy.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/password-policy.service.ts
  - Security: A07 · AC-SEC-PLT-44 · reuse PasswordHasher (new class, built in this story) · test TC-PLT01-009-S02, TC-PLT01-009-S04
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-44), and `@owasp A07 AC-SEC-PLT-44` is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PasswordPolicy built in libs/identity/src/services with its spec (TC-PLT01-009-S02 and S04 unit part, 11 tests); length, common-password list, recent passwords, in this order; the rule is stated in words and the password is never repeated; assertAcceptable throws the standard 422 error; red run first in jest/task7-password-policy-red.log; @status built, @owasp A07 AC-SEC-PLT-44; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build ResetLinkRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-08]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-02 (AC-SEC-PLT-40)
  - Tests first: TC-PLT01-009-S02; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/reset-link/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/reset-link/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ResetLinkRepository folder built in libs/identity/src/repositories/reset-link (contract, database, index, in-memory fake; 10 tests green, TC-PLT01-009-S02 unit part); only the hash of the link value is stored; markUsed is one conditional statement so a link works once; allow-list entry removed; red run first in jest/task8-reset-link-repository-red.log; @status built; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build ResetLinkService in reset-link.service.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-07]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-02 (AC-SEC-PLT-40)
  - Tests first: TC-PLT01-009-S02; unit test reset-link.service.spec.ts beside the class (includes the rollback test: the second write fails, the first is undone; and the late call after the end of the session)
  - Files: backend/libs/identity/src/services/reset-link.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/reset-link.service.ts
  - Security: A07 · AC-SEC-PLT-40 · reuse TokenFactory.hashForStore, SessionEnd.end (through a small interface), TransactionHelper (new class, built in this story) · test TC-PLT01-009-S02
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-40), and `@owasp A07 AC-SEC-PLT-40` is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ResetLinkService built in libs/identity/src/services with its spec (TC-PLT01-009-S02 unit part, 10 tests); the link value is never stored (hash and expiry only), works once and expires, a policy-breaking password is refused and leaves the link usable, the new password, the used mark, the history line and the end of the sessions are one transaction (rollback test), the three refusals of a bad link give one answer; red run first in jest/task9-reset-link-service-red.log; @status built, @owasp A07 AC-SEC-PLT-40; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build SecondStepSecretRepository in contract.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-10]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-05 (AC-SEC-PLT-45)
  - Tests first: TC-PLT01-009-S05; unit test contract.spec.ts beside the class
  - Files: backend/libs/identity/src/repositories/second-step-secret/contract.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/second-step-secret/contract.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecondStepSecretRepository folder built in libs/identity/src/repositories/second-step-secret (contract, database, index, in-memory fake; 6 tests green, TC-PLT01-009-S05 unit part); the table holds a reference to the secret, not the secret; allow-list entry removed (the allow-list is empty again); red run first in jest/task10-second-step-secret-repository-red.log; @status built; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build SecondStepCheck in second-step-check.service.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-09]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-05 (AC-SEC-PLT-45)
  - Tests first: TC-PLT01-009-S05; unit test second-step-check.service.spec.ts beside the class
  - Files: backend/libs/identity/src/services/second-step-check.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/second-step-check.service.ts
  - Security: A07 · AC-SEC-PLT-45 · new (built in this story; no platform class to reuse) · test TC-PLT01-009-S05
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-45), and `@owasp A07 AC-SEC-PLT-45` is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecondStepCheck built in libs/identity/src/services with its spec (TC-PLT01-009-S05 unit part, 11 tests); a privileged role needs a second proof unless a written reason waives it; the proof is an RFC 6238 six-digit time code, constant-time compare, wrong, old or malformed codes refused, an unknown account or an unopened secret is a refusal; checked with the RFC test values; red run first in jest/task11-second-step-check-red.log; @status built, @owasp A07 AC-SEC-PLT-45; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build NeutralAnswerPolicy in neutral-answer.policy.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-11]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-03 (AC-SEC-PLT-42)
  - Tests first: TC-PLT01-009-S03; unit test neutral-answer.policy.spec.ts beside the class
  - Files: backend/libs/identity/src/policies/neutral-answer.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/neutral-answer.policy.ts
  - Security: A07 · AC-SEC-PLT-42 · reuse CachePort.incrementWithExpiry, PasswordHasher.verifyDummy (new class, built in this story) · test TC-PLT01-009-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-42), and `@owasp A07 AC-SEC-PLT-42` is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - NeutralAnswerPolicy built in libs/identity/src/policies with its spec (TC-PLT01-009-S03 unit part, 15 tests); requests limited by identifier and by source through CachePort (the identifier only as a hash), the same answer text and the same time (minimum duration) for a known and an unknown account, the same 429 body at the limit, a counter that cannot be read refuses; red run first in jest/task12-neutral-answer-policy-red.log; @status built, @owasp A07 AC-SEC-PLT-42; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build AccountLockedException in account-locked.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-12]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01 (AC-SEC-PLT-39)
  - Tests first: TC-PLT01-009-S01; unit test account-locked.exception.spec.ts beside the class
  - Files: backend/libs/identity/src/errors/account-locked.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/account-locked.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - AccountLockedException built in libs/identity/src/errors with its spec (TC-PLT01-009-S01 unit part, 3 tests); standard error body, status 423, fixed message, no account name, time or cause in the body; red run first in jest/task13-account-locked-exception-red.log; @status built; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build CreateStaffSignInTablesMigration in YYYYMMDDHHmm_create_staff_sign_in_tables.ts (write the test first, then the code) (P0)  [ST-PLT01-009-BE-13]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-01, AC-US-PLT01-009-02, AC-US-PLT01-009-05 (AC-SEC-PLT-39, AC-SEC-PLT-40, AC-SEC-PLT-45)
  - Tests first: TC-PLT01-009-S01, TC-PLT01-009-S02, TC-PLT01-009-S05; unit test YYYYMMDDHHmm_create_staff_sign_in_tables.spec.ts beside the class
  - Files: backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CreateStaffSignInTablesMigration built in migrations with its spec (TC-PLT01-009-S01, S02, S05 unit part, 8 tests); four tables (failed counts, password history, reset links, second step reference) with hashes and references only, times as timestamptz, the tenant row-level policy added after each table exists and removed first on down; the file keeps the LLD name YYYYMMDDHHmm (real time stamp chosen at deployment); red run first in jest/task14-staff-sign-in-migration-red.log; @status built; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build CommonPasswordFile in common-passwords.txt (write the test first, then the file); with this task the five `S` tests of the story become real (P0)  [ST-PLT01-009-BE-14]
  - Story / criterion: US-PLT01-009 / AC-US-PLT01-009-04 (AC-SEC-PLT-44); closes TC-PLT01-009-S01 to S05
  - Tests first: TC-PLT01-009-S04; a spec that reads the file; the five placeholders of Task 1 are made real
  - Files: source-code/backend/resources/common-passwords.txt
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/resources/common-passwords.txt (non-code file: copied by hand by /prd)
  - Security: A07 · AC-SEC-PLT-44 · new · test TC-PLT01-009-S04
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code `@status` goes to built, and the LLD is updated if the design changed. All security tests of the story (TC-PLT01-009-S01 to S05) are real, pass and are saved under `test-results/security/`. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CommonPasswordFile written in resources/common-passwords.txt (10 tests with its spec; 128 entries, one per line, no repeats, header @status built and @owasp A07 AC-SEC-PLT-44); the five S tests TC-PLT01-009-S01 to S05 are real and pass (security/plt01-009-S01-S05-green.log); the placeholders of Task 1 failed first (security/task1-placeholders-red.log); the classes of the story are exported from libs/identity; Semgrep not run (decision L-38); gate in test-results/security/task15-security-gate.md

## US-PLT02-003 · Platform administrator puts a new tenant into service by configuration and content only (the tenant resolver)

- [x] Task 16: Write the test pack of the story: every test case of its section 2 (TC-PLT02-003-J01 to J04, P01 to P04, C02) as failing tests, and the placeholders of TC-PLT02-003-S01 and S02, and see them fail (P0)  [ST-PLT02-003-BE-01, step 0]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-01 to AC-US-PLT02-003-06
  - Tests first: TC-PLT02-003-J01, J02, J03, J04, P01, P02, P03, P04, C02 (failing tests) and TC-PLT02-003-S01, S02 (placeholders)
  - Files: source-code/backend/apps/admin-api/src/controllers/platform/tenant-readiness.controller.spec.ts, source-code/backend/tests/api/plt02-003-new-tenant.security.spec.ts
  - Pseudo-code: none (test pack)
  - Acceptance: all eleven test cases exist, run and fail for the reason "not built"; results saved in `test-results/security/` (the S placeholders) and `test-results/jest/` (the pack).
  - Completed: 2026-12-27 - test pack written in source-code/backend/apps/admin-api/src/controllers/platform/tenant-readiness.controller.spec.ts (the nine cases TC-PLT02-003-J01 to J04, P01 to P04, C02: all fail with 'not built', jest/task16-test-pack-red.log) and the placeholders of TC-PLT02-003-S01 and S02 in tests/api/plt02-003-new-tenant.security.spec.ts (both fail with 'not built', security/task16-placeholders-red.log). The default suite is red from here until Task 24 (pack) and Tasks 27 and 28 (S tests); tsc and the structure check pass.

- [x] Task 17: Build TenantNotReadyException in tenant-not-ready.exception.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-06]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-02, AC-US-PLT02-003-03 (supporting)
  - Tests first: unit test tenant-not-ready.exception.spec.ts beside the class
  - Files: backend/libs/reports/src/errors/tenant-not-ready.exception.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/errors/tenant-not-ready.exception.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantNotReadyException built in libs/reports/src/errors with its spec (4 tests); standard body, status 409, fixed message, the missing items as fields (plain item names only, nothing else reaches the body); red run first in jest/task17-tenant-not-ready-exception-red.log; @status built; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build TenantMinimumSetReaderPort in tenant-minimum-set-reader.port.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-04]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-02 (supporting)
  - Tests first: contract test of the port against the stand-in (tenant-minimum-set-reader.port.spec.ts); same inputs and answers as the owner epic will give
  - Files: backend/libs/reports/src/ports/tenant-minimum-set-reader.port.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.port.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantMinimumSetReaderPort built in libs/reports/src/ports with its spec (TC-PLT02-003-C02 first part, 3 tests); the port gives the facts of a tenant (environment, languages, branding, lessons, dealers, administrators, running services) or null; isTenantFacts is the contract check, the stand-in is checked against it in Task 20; red run first in jest/task18-tenant-minimum-set-reader-port-red.log; @status built; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build TenantResolverPort in tenant-resolver.port.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-07]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-03, AC-US-PLT02-003-05 (supporting)
  - Tests first: contract test of the port against the stand-in (tenant-resolver.port.spec.ts)
  - Files: backend/libs/tenants/src/ports/tenant-resolver.port.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.port.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantResolverPort built in libs/tenants/src/ports with its spec (6 tests); four ways to find a tenant (host, code, key id) and its status, null for an unknown one; the five status names of the LLD; isResolvedTenant and isTenantStatus are the contract checks; red run first in jest/task19-tenant-resolver-port-red.log; @status built; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build InMemoryTenantMinimumSetReader in tenant-minimum-set-reader.fakes.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-05]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-02 (supporting)
  - Tests first: unit test tenant-minimum-set-reader.fakes.spec.ts: the stand-in answers as the port says and can be told what to return (seed, failNext)
  - Files: backend/libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - InMemoryTenantMinimumSetReader built in libs/reports/src/ports with its spec (TC-PLT02-003-C02 contract check against the port, 8 tests); seed and failNext, copies out, a new tenant starts with nothing set up, reads are recorded and change nothing; red run first in jest/task20-in-memory-tenant-minimum-set-reader-red.log; @status built; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build InMemoryTenantResolver in tenant-resolver.fakes.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-09]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-03, AC-US-PLT02-003-05 (supporting)
  - Tests first: unit test tenant-resolver.fakes.spec.ts: the stand-in answers as the port says and can be told what to return (seed, failNext)
  - Files: backend/libs/tenants/src/ports/tenant-resolver.fakes.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.fakes.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - InMemoryTenantResolver built in libs/tenants/src/ports with its spec (9 tests); seed, failNext, a host name matched whatever its case, port or trailing dot, null for anything unknown, copies out, checked with the contract functions of the port; red run first in jest/task21-in-memory-tenant-resolver-red.log; @status built; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build MinimumSetPolicy in minimum-set.policy.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-03]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-02, AC-US-PLT02-003-03 (supporting)
  - Tests first: unit test minimum-set.policy.spec.ts: each rule at its limit, one below and one above
  - Files: backend/libs/reports/src/policies/minimum-set.policy.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/policies/minimum-set.policy.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - MinimumSetPolicy built in libs/reports/src/policies with its spec (10 tests); the five items (languages, branding, published lesson, dealer, Tenant Administrator), each count rule tested one below, at and one above its limit; limits can be given (suggested one of each, point P-6); red run first in jest/task22-minimum-set-policy-red.log; @status built; gate in test-results/security/task22-security-gate.md

- [x] Task 23: Build TenantReadiness in tenant-readiness.service.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-02]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-02, AC-US-PLT02-003-04 (supporting)
  - Tests first: unit test tenant-readiness.service.spec.ts beside the class
  - Files: backend/libs/reports/src/services/tenant-readiness.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/tenant-readiness.service.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantReadiness built in libs/reports/src/services with its spec (US-PLT02-003 supporting tests, 12 tests); check reads one tenant and marks the five items present or missing, says ready only when all are present, shows environment, isolation and the number of running services, answers 404 for an unknown tenant, changes nothing; assertCanOpen throws TenantNotReadyException with the missing items; red run first in jest/task23-tenant-readiness-red.log; @status built; gate in test-results/security/task23-security-gate.md

- [x] Task 24: Build TenantReadinessController in tenant-readiness.controller.ts; with this task the nine J, P and C tests of the pack (Task 16) become real (write the test first, then the code) (P0)  [ST-PLT02-003-BE-01]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-01 to AC-US-PLT02-003-04
  - Tests first: TC-PLT02-003-C02, J01, J02, J03, J04, P01, P02, P03, P04 (written in Task 16 in tenant-readiness.controller.spec.ts); the route is guarded and in the route inventory
  - Files: backend/apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/admin-api/src/controllers/platform/tenant-readiness.controller.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. All nine tests of the pack pass. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantReadinessController built in apps/admin-api/src/controllers/platform with the test pack made real: TC-PLT02-003-J01 to J04, P01 to P04 (over HTTP with supertest and the standard error filter) and C02, 11 tests incl. the route guard check; GET platform/tenant-readiness?tenantId=, permission platform.operate, bad id 422, unknown tenant 404; libs/reports gets its public door; red run first in jest/task24-tenant-readiness-controller-red.log; @status built; gate in test-results/security/task24-security-gate.md

- [x] Task 25: Build TenantResolverService in tenant-resolver.service.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-08]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-03, AC-US-PLT02-003-05 (supporting)
  - Tests first: unit test tenant-resolver.service.spec.ts beside the class
  - Files: backend/libs/tenants/src/services/tenant-resolver.service.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/services/tenant-resolver.service.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantResolverService built with 16 tests: host, code and key id lookups with a short cache, null for unknown or malformed values, status always fresh, no tenant from body or query; gate in test-results/security/task25-security-gate.md

- [x] Task 26: Build TenantOpenGuard in tenant-open.guard.ts (write the test first, then the code) (P0)  [ST-PLT02-003-BE-10]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-03 (supporting)
  - Tests first: unit test tenant-open.guard.spec.ts beside the class
  - Files: backend/libs/security/src/guards/tenant-open.guard.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/security/src/guards/tenant-open.guard.ts
  - Acceptance: every test of this card passes. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - TenantOpenGuard built with 12 tests: open tenant passes, setting-up tenant only for tenant.setup or platform.operate, suspended or offboarded refused for all with sessions ended and refusal written, fail closed; gate in test-results/security/task26-security-gate.md

- [x] Task 27: Build RecordPlatformActionCommand in record-platform-action.command.ts; with this task TC-PLT02-003-S02 becomes real (write the test first, then the code) (P0)  [ST-PLT02-003-BE-11]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-06 (AC-SEC-PLT02-X-15)
  - Tests first: TC-PLT02-003-S02; unit test record-platform-action.command.spec.ts beside the class
  - Files: backend/apps/control-panel/src/commands/record-platform-action.command.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/apps/control-panel/src/commands/record-platform-action.command.ts
  - Security: A09 · AC-SEC-PLT02-X-15 · reuse AuditWriter.record, TransactionHelper.run · test TC-PLT02-003-S02
  - Acceptance: the security test TC-PLT02-003-S02 of AC-SEC-PLT02-X-15 passes, and `@owasp A09 AC-SEC-PLT02-X-15` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - RecordPlatformActionCommand built with 8 tests: one audit entry (who, what, when, from where) in one transaction, entry id printed, bad arguments write nothing; gate in test-results/security/task27-security-gate.md

- [x] Task 28: Build NewTenantIsolationProbe in new-tenant-isolation.probe.ts; with this task TC-PLT02-003-S01 becomes real (write the test first, then the code) (P0)  [ST-PLT02-003-BE-12]
  - Story / criterion: US-PLT02-003 / AC-US-PLT02-003-05 (AC-SEC-PLT02-X-14)
  - Tests first: TC-PLT02-003-S01; unit test new-tenant-isolation.probe.spec.ts beside the class
  - Files: backend/tests/tenancy/new-tenant-isolation.probe.ts
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/tenancy/new-tenant-isolation.probe.ts
  - Security: A01 · AC-SEC-PLT02-X-14 · reuse BaseModel.forTenant, TenancyProbe.crossTenantRead, KeyServicePort.getKey · test TC-PLT02-003-S01
  - Acceptance: the security test TC-PLT02-003-S01 of AC-SEC-PLT02-X-14 passes, and `@owasp A01 AC-SEC-PLT02-X-14` is in the class block; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - NewTenantIsolationProbe built with 12 tests (8 probe, 4 security); TC-PLT02-003-S01 and S02 are now real and green (S02 depends on Task 27 command); gate in test-results/security/task28-security-gate.md

## Closing

- [x] Task 29: Regression and close: re-run the baseline set plus the new tests (all 16 new test cases included: the 7 `S` tests TC-PLT01-009-S01 to S05 and TC-PLT02-003-S01, S02, and the nine J, P and C tests of US-PLT02-003), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name, write `test-results/summary.md` and the sprint rows of `RELEASE.md` and `INDEX.md` (P0)  [CLOSE]
  - Story / criterion: all stories of the sprint
  - Tests first: none; the run is the test
  - Files: `docs/releases/R3/sprints/S05/test-results/summary.md`
  - Acceptance: every baseline test (the 1330 backend and the 72 front-end tests of S01 to S04) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the two stories show their results (5 `S` tests for US-PLT01-009; 2 `S` and 9 J, P and C tests for US-PLT02-003); the `S` tests of the project show 56 + 7 = 63. R3 closes in S06: the release gate of R3 is not run here.
  - Completed: 2026-12-27 - 2026-12-27 - closing regression: npm test 191 files / 1569 tests (1330 earlier + 239 new), 0 skipped; e2e 1; front end 72; structure check pass (both); audit 0; tsc 0; all 1330 earlier tests present by name; 7 new S tests pass (63 in all); summary.md, RELEASE.md and INDEX.md written; saved in test-results/regression/2026-12-27_closing/

