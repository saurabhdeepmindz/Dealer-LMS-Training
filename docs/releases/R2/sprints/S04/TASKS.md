# TASKS · Sprint S04 · Release R2 (foundation: platform security classes, part 4: input checks, output encoding, file checks)

Made by `/prd` (skill prd-from-lld) from the sub-task documents of US-PLT01-002, 003 and 004. The three stories do not call each other, except that the stored-file migration (004-BE-10) needs the tenant policy builder of S03 (built). The cards are in one **build order**: story 002 first, then 003, then 004; inside a story a card comes after every card it calls or throws, and the closing card of each story (the one that makes its `S` tests real) comes last for its story. The first task of each story writes the placeholders of its security tests and is placed just before the story's first card. Test tasks come first inside each sub-task. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R2/sprints/S04/test-results/` (`jest/` holds the Vitest unit and API results, `security/` the `S` tests and the security gate notes, `regression/` the baseline and closing runs). S04 closes release R2, so the last task also runs the release gate.

Counts: 31 tasks = Task 0 baseline + 3 placeholder tasks + 26 card tasks (002: 8, 003: 8, 004: 10) + closing regression.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S03: 1007 tests in 137 files, of which 43 are security `S` tests; `npm test` and `npm run test:e2e` in `source-code/backend`, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 1007 of S01 to S03 (43 `S` tests: 25 of R1 and 18 of S03)
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: S03 ended with the pseudo-code spec of the route inventory built, so plain `npm test` has no exclusion any more; the pseudo-code that `/prd` copied for S04 holds no spec.
  - Completed: 2026-12-27 - npm test 137 files / 1007 tests, npm run test:e2e 1 test, lint:structure pass in back end and front end, audit 0 vulnerabilities, 0 skipped; equals the S03 closing run; saved in test-results/regression/2026-12-27_baseline/ (tsc errors only in the copied pseudo-code skeletons, as at the start of S03)


## US-PLT01-002 · Platform accepts only well-formed input and treats hostile text as plain text

- [x] Task 1: Write the placeholder of each security test of the story (TC-PLT01-002-S01, TC-PLT01-002-S02, TC-PLT01-002-S03, TC-PLT01-002-S04, TC-PLT01-002-S05, TC-PLT01-002-S06) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-002-IN-01, step 0]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-01 to AC-US-PLT01-002-06
  - Tests first: TC-PLT01-002-S01, TC-PLT01-002-S02, TC-PLT01-002-S03, TC-PLT01-002-S04, TC-PLT01-002-S05, TC-PLT01-002-S06 (placeholders)
  - Files: source-code/backend/tests/api/plt01-002-input-checks.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-002-input-checks.security.spec.ts; all six fail with 'not built' (red); log in test-results/security/task1-placeholders-red.log. The default suite is red from here until the closing card of the story is built; the structure check passes.

- [x] Task 2: Build SortFilterWhitelist in sort-filter-whitelist.service.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-02]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-03 (AC-SEC-PLT-17)
  - Tests first: TC-PLT01-002-S03; unit test sort-filter-whitelist.service.spec.ts beside the class
  - Files: `backend/libs/core/src/services/sort-filter-whitelist.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/sort-filter-whitelist.service.ts
  - Security: A03 · AC-SEC-PLT-17 · new (built in this story; no platform class to reuse) · test TC-PLT01-002-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-17), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SortFilterWhitelist built in libs/core/src/services/sort-filter-whitelist.service.ts with its spec (22 tests green, TC-PLT01-002-S03 unit part; red run first in jest/task2-sort-filter-whitelist-red.log); closed list, same 422 as every field failure; @status built, @owasp A03 AC-SEC-PLT-17 in the class block; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build SafeHeaderValue in safe-header-value.service.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-03]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-04 (AC-SEC-PLT-18)
  - Tests first: TC-PLT01-002-S04; unit test safe-header-value.service.spec.ts beside the class
  - Files: `backend/libs/common/src/services/safe-header-value.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-header-value.service.ts
  - Security: A03 · AC-SEC-PLT-18 · new · test TC-PLT01-002-S04
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-18), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SafeHeaderValue built in libs/common/src/services/safe-header-value.service.ts with its spec (16 tests green, TC-PLT01-002-S04 unit part; red run first in jest/task3-safe-header-value-red.log); removes line breaks and every control character, length cut; @status built, @owasp A03 AC-SEC-PLT-18 in the class block; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build ValidationFailedException in validation-failed.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-07]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-01 (AC-SEC-PLT-13)
  - Tests first: TC-PLT01-002-S01; unit test validation-failed.exception.spec.ts beside the class
  - Files: `backend/libs/core/src/errors/validation-failed.exception.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/validation-failed.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ValidationFailedException built in libs/core/src/errors/validation-failed.exception.ts with its spec (6 tests green, TC-PLT01-002-S01 unit part; red run first in jest/task4-validation-failed-red.log); 422, fixed text, hostile field names replaced, 50 fields at most; @status built; taken before Task 2 (see DECISIONS-LOG); gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build StrictValidationPipe in strict-validation.pipe.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-01]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-01 (AC-SEC-PLT-13)
  - Tests first: TC-PLT01-002-S01; unit test strict-validation.pipe.spec.ts beside the class
  - Files: `backend/libs/core/src/pipes/strict-validation.pipe.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/pipes/strict-validation.pipe.ts
  - Security: A03 · AC-SEC-PLT-13 · new · test TC-PLT01-002-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-13), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - StrictValidationPipe built in libs/core/src/pipes/strict-validation.pipe.ts with its spec (26 tests green, TC-PLT01-002-S01 unit part; red run first in jest/task5-strict-validation-pipe-red.log); schema per body, query, path; closed by default; clean copy returned; @status built, @owasp A03 AC-SEC-PLT-13 in the class block; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build PlainDataReader in plain-data-reader.service.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-04]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-06 (AC-SEC-PLT-53)
  - Tests first: TC-PLT01-002-S06; unit test plain-data-reader.service.spec.ts beside the class
  - Files: `backend/libs/core/src/services/plain-data-reader.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/plain-data-reader.service.ts
  - Security: A08 · AC-SEC-PLT-53 · new · test TC-PLT01-002-S06
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-53), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - PlainDataReader built in libs/core/src/services/plain-data-reader.service.ts with its spec (21 tests green, TC-PLT01-002-S06 unit part; red run first in jest/task6-plain-data-reader-red.log); JSON, csv and cell text only, checked with the schema of StrictValidationPipe; @status built, @owasp A08 AC-SEC-PLT-53 in the class block; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build SearchTerm in search-term.util.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-05]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-02 (AC-SEC-PLT-14)
  - Tests first: TC-PLT01-002-S02; unit test search-term.util.spec.ts beside the class
  - Files: `backend/libs/database/src/utils/search-term.util.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/utils/search-term.util.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SearchTerm built in libs/database/src/utils/search-term.util.ts with its spec (9 tests green, TC-PLT01-002-S02 unit part; red run first in jest/task7-search-term-red.log); LIKE pattern for a bound value, pattern characters escaped; @status built; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build SafeCommand in safe-command.service.ts (write the test first, then the code) (P0)  [ST-PLT01-002-BE-06]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-05 (AC-SEC-PLT-19)
  - Tests first: TC-PLT01-002-S05; unit test safe-command.service.spec.ts beside the class
  - Files: `backend/libs/common/src/services/safe-command.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-command.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SafeCommand built in libs/common/src/services/safe-command.service.ts with its spec (16 tests green, TC-PLT01-002-S05 unit part; red run first in jest/task8-safe-command-red.log); execFile with no shell, fixed list, checked values; @status built; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build SemgrepInputRules in input-rules.yml (write the test first, then the code); with this task the six `S` tests of the story become real (P0)  [ST-PLT01-002-IN-01]
  - Story / criterion: US-PLT01-002 / AC-US-PLT01-002-02, AC-US-PLT01-002-05 (AC-SEC-PLT-14, AC-SEC-PLT-19); closes TC-PLT01-002-S01 to S06
  - Tests first: TC-PLT01-002-S02, TC-PLT01-002-S05; a spec that reads the rule file (as in S01 and S02, Semgrep is not run); the six placeholders of Task 1 are made real
  - Files: `source-code/infra/semgrep/input-rules.yml`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/semgrep/input-rules.yml (non-code file: written by hand from this path)
  - Security: A03 · AC-SEC-PLT-14 and AC-SEC-PLT-19 · new · test TC-PLT01-002-S02, TC-PLT01-002-S05
  - Acceptance: the security test of each criterion named in the OWASP row passes (S tests of AC-SEC-PLT-14 and AC-SEC-PLT-19), and @owasp is in the header of the rule file. All security tests of the story (TC-PLT01-002-S01 to S06) are real, pass and are saved under `test-results/security/`. Security gate of `/dev` run.
  - Completed: 2026-12-27 - input-rules.yml written in infra/semgrep with its spec (8 tests green; red run first in jest/task9-input-rules-red.log, rule file absent); the six S tests TC-PLT01-002-S01 to S06 are real and pass (6 tests, security/plt01-002-S01-S06-green.log); @status built, @owasp A03 AC-SEC-PLT-14 and AC-SEC-PLT-19 in the header; Semgrep not run (decision L-38), the same scans made by hand; gate in test-results/security/task9-security-gate.md


## US-PLT01-003 · Platform shows text as text and sends the project's browser protections with every response

- [x] Task 10: Write the placeholder of each security test of the story (TC-PLT01-003-S01, TC-PLT01-003-S02, TC-PLT01-003-S03, TC-PLT01-003-S04) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-003-BE-02, step 0]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-01 to AC-US-PLT01-003-04
  - Tests first: TC-PLT01-003-S01, TC-PLT01-003-S02, TC-PLT01-003-S03, TC-PLT01-003-S04 (placeholders)
  - Files: source-code/frontend/tests/unit/plt01-003-browser-protections.security.spec.tsx (and the small test setup of the front end: `vitest.config.mts`, run with the back end's vitest, no new package)
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/frontend/tests/unit/plt01-003-browser-protections.security.spec.tsx; all four fail with 'not built' (red); log in test-results/security/task10-placeholders-red.log. Front-end test setup added without a new package: vitest.config.mts, script test:unit (runs the vitest of the back end), tests/unit excluded from the front-end tsc. The front-end suite is red from here until the closing card of the story is built; the structure check passes.

- [x] Task 11: Build CorsAllowList in cors-allow-list.service.ts (write the test first, then the code) (P0)  [ST-PLT01-003-BE-01]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-03 (AC-SEC-PLT-28)
  - Tests first: TC-PLT01-003-S03; unit test cors-allow-list.service.spec.ts beside the class
  - Files: `backend/libs/security/src/services/cors-allow-list.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/cors-allow-list.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - CorsAllowList built in libs/security/src/services/cors-allow-list.service.ts with its spec (20 tests green, TC-PLT01-003-S03 unit part; red run first in jest/task11-cors-allow-list-red.log); exact origins, closed when empty, CORS options from the list; @status built; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build SecurityHeadersInterceptor in security-headers.interceptor.ts (write the test first, then the code) (P0)  [ST-PLT01-003-BE-02]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-02 (AC-SEC-PLT-27)
  - Tests first: TC-PLT01-003-S02; unit test security-headers.interceptor.spec.ts beside the class
  - Files: `backend/libs/security/src/interceptors/security-headers.interceptor.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/security-headers.interceptor.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecurityHeadersInterceptor built in libs/security/src/interceptors/security-headers.interceptor.ts with its spec (7 tests green, TC-PLT01-003-S02 unit part; red run first in jest/task12-security-headers-red.log); headers set before the route runs, so errors carry them; @status built; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build SecurityHeaderSet in security-header-set.ts (write the test first, then the code) (P0)  [ST-PLT01-003-FE-03]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-02 (AC-SEC-PLT-27)
  - Tests first: TC-PLT01-003-S02; unit test security-header-set.spec.ts beside the class
  - Files: `frontend/src/lib/security/security-header-set.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/security-header-set.ts
  - Security: A05 · AC-SEC-PLT-27 · new · test TC-PLT01-003-S02
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-27), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SecurityHeaderSet built in frontend/src/lib/security/security-header-set.ts with its spec in frontend/tests/unit (8 tests green, TC-PLT01-003-S02 unit part; red run first in jest/task13-security-header-set-red.log); content policy with a nonce per response; @status built, @owasp A05 AC-SEC-PLT-27 in the class block; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build ShellProxy in proxy.ts (write the test first, then the code) (P0)  [ST-PLT01-003-FE-04]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-02, AC-US-PLT01-003-03 (AC-SEC-PLT-27, AC-SEC-PLT-28)
  - Tests first: TC-PLT01-003-S02, TC-PLT01-003-S03; unit test proxy.spec.ts beside the class
  - Files: `frontend/src/proxy.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/proxy.ts
  - Security: A05 · AC-SEC-PLT-28 · reuse SecurityHeaderSet (Task 13) · test TC-PLT01-003-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-28), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ShellProxy built in frontend/src/proxy.ts with its spec in frontend/tests/unit (17 tests green, TC-PLT01-003-S02 and S03 unit parts; red run first in jest/task14-proxy-red.log); header set with a new nonce per response, a write from an unlisted origin refused with the standard 403 body, closed when the list is empty; the list is read from setting ALLOWED_ORIGINS (see DECISIONS-LOG); @status built, @owasp A05 AC-SEC-PLT-28 in the class block; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build OutputEncoder in OutputEncoder.tsx (write the test first, then the code) (P0)  [ST-PLT01-003-FE-01]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-01 (AC-SEC-PLT-15)
  - Tests first: TC-PLT01-003-S01; unit test OutputEncoder.spec.tsx beside the class
  - Files: `frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx and index.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx
  - Security: A03 · AC-SEC-PLT-15 · new · test TC-PLT01-003-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-15), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - OutputEncoder built in frontend/src/components/shared/OutputEncoder with its index.ts and its spec in frontend/tests/unit (14 tests green, TC-PLT01-003-S01 unit part; red run first in jest/task15-output-encoder-red.log); text is escaped by React, no markup prop; the F2 entry of the front-end allow-list removed; @status built; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build NoRawHtmlRule in eslint.config.mjs (extend the existing file; write the check first, then the rule) (P0)  [ST-PLT01-003-FE-02]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-01 (AC-SEC-PLT-15)
  - Tests first: TC-PLT01-003-S01; a spec that lints a sample file with the config and expects the raw-HTML property to be refused (saved as a report)
  - Files: frontend/eslint.config.mjs (extend the existing file)
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/eslint.config.mjs (non-code file: written by hand from this path)
  - Acceptance: the check passes (written first), the config still lints the existing code, and the pseudo-code header is kept as a comment. Results saved to `test-results/`; security gate of `/dev` run.
  - Completed: 2026-12-27 - NoRawHtmlRule written into frontend/eslint.config.mjs (existing config kept, five raw-markup patterns are errors) with its spec in frontend/tests/unit (7 tests green, TC-PLT01-003-S01 lint part; red run first in jest/task16-no-raw-html-red.log); the code of the front end holds none; @status built; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build SriHashes in sri-hashes.ts (write the test first, then the code) (P0)  [ST-PLT01-003-FE-05]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-04 (AC-SEC-PLT-52)
  - Tests first: TC-PLT01-003-S04; unit test sri-hashes.spec.ts beside the class
  - Files: `frontend/src/lib/security/sri-hashes.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/lib/security/sri-hashes.ts
  - Security: A08 · AC-SEC-PLT-52 · new · test TC-PLT01-003-S04
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-52), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - SriHashes built in frontend/src/lib/security/sri-hashes.ts with its spec in frontend/tests/unit (9 tests green, TC-PLT01-003-S04 unit part; red run first in jest/task17-sri-hashes-red.log); a cross-origin file needs its written hash, the list starts empty; @status built, @owasp A08 AC-SEC-PLT-52 in the class block; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build SriCheck in check-sri.cjs (write the test first, then the code); with this task the four `S` tests of the story become real (P0)  [ST-PLT01-003-FE-06]
  - Story / criterion: US-PLT01-003 / AC-US-PLT01-003-04 (AC-SEC-PLT-52); closes TC-PLT01-003-S01 to S04
  - Tests first: TC-PLT01-003-S04; a spec that runs the script on a sample page (frontend vitest); the four placeholders of Task 10 are made real
  - Files: `frontend/scripts/check-sri.cjs`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/scripts/check-sri.cjs (non-code file: written by hand from this path)
  - Acceptance: the spec passes (written first), a cross-origin script or style without a hash fails the check, a changed file fails; all security tests of the story (TC-PLT01-003-S01 to S04) are real, pass and are saved under `test-results/security/`. Security gate of `/dev` run.
  - Completed: 2026-12-27 - check-sri.cjs written in frontend/scripts with its spec in frontend/tests/unit (13 tests green; red run first in jest/task18-check-sri-red.log); the four S tests TC-PLT01-003-S01 to S04 are real and pass (4 tests, security/plt01-003-S01-S04-green.log; whole front-end suite 7 files, 72 tests, security/plt01-003-frontend-suite-green.log); @status built, @owasp A08 AC-SEC-PLT-52 in the class block; gate in test-results/security/task18-security-gate.md


## US-PLT01-004 · Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

- [x] Task 19: Write the placeholder of each security test of the story (TC-PLT01-004-S01, TC-PLT01-004-S02, TC-PLT01-004-S03) from the Given / When / Then of its criterion and see them fail (P0)  [ST-PLT01-004-BE-10, step 0]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 to AC-US-PLT01-004-03
  - Tests first: TC-PLT01-004-S01, TC-PLT01-004-S02, TC-PLT01-004-S03 (placeholders)
  - Files: source-code/backend/tests/api/plt01-004-files-and-signatures.security.spec.ts
  - Pseudo-code: none (test placeholders)
  - Acceptance: one placeholder per `S` test exists, runs and fails for the reason "not built"; results saved in `test-results/security/`.
  - Completed: 2026-12-27 - placeholders in source-code/backend/tests/api/plt01-004-files-and-signatures.security.spec.ts; all three fail with 'not built' (red); log in test-results/security/task19-placeholders-red.log. The default suite is red from here until the closing card of the story is built; the structure check passes.

- [x] Task 20: Build FileRefusedException in file-refused.exception.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-09]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 (AC-SEC-PLT-16)
  - Tests first: TC-PLT01-004-S01; unit test file-refused.exception.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/errors/file-refused.exception.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/errors/file-refused.exception.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - FileRefusedException built in libs/infrastructure/src/errors/file-refused.exception.ts with its spec (10 tests green, TC-PLT01-004-S01 unit part; red run first in jest/task20-file-refused-red.log); 422 / 409 / 404 by reason, fixed texts, the file name only in the log detail; @status built; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build FileStoragePort in file-storage.port.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-02]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 (AC-SEC-PLT-16)
  - Tests first: TC-PLT01-004-S01; unit test file-storage.port.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/ports/file-storage.port.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/file-storage.port.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - FileStoragePort built in libs/infrastructure/src/ports/file-storage.port.ts with its in-memory fake file-storage.fakes.ts and its spec (25 tests green, TC-PLT01-004-S01 unit part; red run first in jest/task21-file-storage-port-red.log); keys are tenant/id of plain characters, a stored file is never replaced; @status built; gate in test-results/security/task21-security-gate.md

- [x] Task 22: Build FileChecker in file-checker.service.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-01]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 (AC-SEC-PLT-16)
  - Tests first: TC-PLT01-004-S01; unit test file-checker.service.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/services/file-checker.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-checker.service.ts
  - Security: A03 · AC-SEC-PLT-16 · new · test TC-PLT01-004-S01
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-16), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - FileChecker built in libs/infrastructure/src/services/file-checker.service.ts with its spec (41 tests green, TC-PLT01-004-S01 unit part; red run first in jest/task22-file-checker-red.log); type from the first bytes, closed list, size first, safe names, file must open, active content refused; @status built, @owasp A03 AC-SEC-PLT-16 in the class block; gate in test-results/security/task22-security-gate.md

- [x] Task 23: Build S3FileStorageAdapter in s3-file-storage.adapter.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-03]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 (AC-SEC-PLT-16)
  - Tests first: TC-PLT01-004-S01; unit test s3-file-storage.adapter.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/s3-file-storage.adapter.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - S3FileStorageAdapter built in libs/infrastructure/src/adapters/s3-file-storage.adapter.ts with its spec (9 tests green, TC-PLT01-004-S01 unit part; red run first in jest/task23-s3-adapter-red.log); minimal S3Like client interface and a fake, no AWS package; private, encrypted, download-only, never over a stored file; @status built; gate in test-results/security/task23-security-gate.md

- [x] Task 24: Build ChecksumGuard in checksum-guard.service.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-05]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-02 (AC-SEC-PLT-49)
  - Tests first: TC-PLT01-004-S02; unit test checksum-guard.service.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/services/checksum-guard.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/checksum-guard.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - ChecksumGuard built in libs/infrastructure/src/services/checksum-guard.service.ts with its spec (16 tests green, TC-PLT01-004-S02 unit part; red run first in jest/task24-checksum-guard-red.log); SHA-256, constant-time compare, an odd stored value fails closed; @status built; gate in test-results/security/task24-security-gate.md

- [x] Task 25: Build FileStore in file-store.service.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-04]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01, AC-US-PLT01-004-02 (AC-SEC-PLT-16, AC-SEC-PLT-49)
  - Tests first: TC-PLT01-004-S01, TC-PLT01-004-S02; unit test file-store.service.spec.ts beside the class
  - Files: `backend/libs/infrastructure/src/services/file-store.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/file-store.service.ts
  - Security: A08 · AC-SEC-PLT-49 · reuse FileChecker, FileStoragePort, ChecksumGuard (Tasks 21, 22, 24) · test TC-PLT01-004-S02
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-49), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - FileStore built in libs/infrastructure/src/services/file-store.service.ts with its spec (10 tests green, TC-PLT01-004-S01 and S02 unit parts; red run first in jest/task25-file-store-red.log); the reference row (StoredFileIndex port, in-memory in the spec) and the refusal sink (FileEventSink port) are minimal interfaces; no file without its row; another tenant gets the missing-file answer; @status built, @owasp A08 AC-SEC-PLT-49 in the class block; gate in test-results/security/task25-security-gate.md

- [x] Task 26: Build HmacSigner in hmac-signer.service.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-06]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-03 (AC-SEC-PLT-51)
  - Tests first: TC-PLT01-004-S03; unit test hmac-signer.service.spec.ts beside the class
  - Files: `backend/libs/common/src/services/hmac-signer.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/hmac-signer.service.ts
  - Security: A08 · AC-SEC-PLT-51 · new · test TC-PLT01-004-S03
  - Acceptance: the security test of each criterion named in the OWASP row passes (S test of AC-SEC-PLT-51), and @owasp <code> <criterion> is in the class block of the pseudo-code. The class is not marked built before that. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - HmacSigner built in libs/common/src/services/hmac-signer.service.ts with its spec (19 tests green, TC-PLT01-004-S03 unit part; red run first in jest/task26-hmac-signer-red.log); HMAC-SHA256, key from a provider (minimal SigningKeyProvider interface, KeyServicePort fits), verify never throws and never passes on a missing or weak key; @status built, @owasp A08 AC-SEC-PLT-51 in the class block; gate in test-results/security/task26-security-gate.md

- [x] Task 27: Build DocumentSigner in document-signer.service.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-07]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-03 (AC-SEC-PLT-51)
  - Tests first: TC-PLT01-004-S03; unit test document-signer.service.spec.ts beside the class
  - Files: `backend/libs/certificates/src/services/document-signer.service.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/certificates/src/services/document-signer.service.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - DocumentSigner built in libs/certificates/src/services/document-signer.service.ts with its spec (14 tests green, TC-PLT01-004-S03 unit part; red run first in jest/task27-document-signer-red.log); signs the fingerprint with tenant, document, signer, time and key name through HmacSigner; verify never throws and never passes on a doubt; the certificates index now exports it; @status built; gate in test-results/security/task27-security-gate.md

- [x] Task 28: Build DownloadPermissionGuard in download-permission.guard.ts (write the test first, then the code) (P0)  [ST-PLT01-004-BE-08]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-01 (AC-SEC-PLT-16)
  - Tests first: TC-PLT01-004-S01; unit test download-permission.guard.spec.ts beside the class
  - Files: `backend/apps/file-services/src/guards/download-permission.guard.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/file-services/src/guards/download-permission.guard.ts
  - Acceptance: the unit test passes (written first), the class stays within 250 lines and 30 lines per method, the pseudo-code @status goes to built, and the LLD is updated if the design changed. Results saved to `test-results/`; security gate of `/dev` run (security tests, control check, scan, secrets, findings).
  - Completed: 2026-12-27 - DownloadPermissionGuard built in apps/file-services/src/guards/download-permission.guard.ts with its spec (15 tests green, TC-PLT01-004-S01 unit part; red run first in jest/task28-download-guard-red.log); a clear yes from the owner's FileAccessChecker is needed, every other outcome is the same recorded 403, through FailClosedRunner; @status built; gate in test-results/security/task28-security-gate.md

- [x] Task 29: Build CreateStoredFileMigration in YYYYMMDDHHmm_create_stored_file.ts (write the test first, then the code); with this task the three `S` tests of the story become real (P0)  [ST-PLT01-004-BE-10]
  - Story / criterion: US-PLT01-004 / AC-US-PLT01-004-02 (AC-SEC-PLT-49); closes TC-PLT01-004-S01 to S03
  - Tests first: TC-PLT01-004-S02; unit test YYYYMMDDHHmm_create_stored_file.spec.ts beside the migration (the real time stamp is chosen by `/dev`); the three placeholders of Task 19 are made real
  - Files: `backend/migrations/YYYYMMDDHHmm_create_stored_file.ts`
  - Pseudo-code: docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stored_file.ts
  - Acceptance: the migration spec passes (written first; tenant isolation applied with TenantPolicyBuilder.apply of S03, ST-PLT01-001-BE-12, built), the pseudo-code @status goes to built; all security tests of the story (TC-PLT01-004-S01 to S03) are real, pass and are saved under `test-results/security/`. Security gate of `/dev` run.
  - Completed: 2026-12-27 - CreateStoredFileMigration built in backend/migrations/YYYYMMDDHHmm_create_stored_file.ts with its spec (4 tests; reference table with unique storage key, checksum and tenant policy, no column for the bytes; red run first in jest/task29-stored-file-red.log); the 3 security tests TC-PLT01-004-S01..S03 are real and green (3 tests, security/plt01-004-S01-S03-green.log); whole backend suite green: 159 files, 1330 tests; @status built; gate in test-results/security/task29-security-gate.md


## Regression and close

- [x] Task 30: Regression and close, and release gate of R2: re-run the baseline set plus the new tests (all 13 new `S` tests included), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name, run the release gate of R2 (all earlier releases and the sprints of R2) and write `test-results/summary.md` and the go / no-go line of `RELEASE.md` (P0)  [CLOSE]
  - Story / criterion: all stories of the sprint
  - Tests first: none; the run is the test
  - Files: `docs/releases/R2/sprints/S04/test-results/summary.md`, `docs/releases/R2/test-results/regression/<date>_release/`
  - Acceptance: every baseline test (the 1007 of S01 to S03) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the three stories show their `S` results (6 + 4 + 3 = 13); the release gate shows the 43 + 13 = 56 `S` tests of R2 and R1 together; `INDEX.md` of module PLT and `RELEASE.md` are updated with the figures (go / no-go is the owner's decision).

  - Completed: 2026-12-27 - Closing regression and release gate of R2 run: backend 159 files, 1330 tests pass (the 1007 earlier tests all present by name, none skipped), e2e 1, front end 7 files 72 tests, structure checks (both) pass, audit 0, tsc 0 errors; the 13 S tests of S04 pass (56 for R1 and R2); logs in test-results/regression/2026-12-27_closing/ and docs/releases/R2/test-results/regression/2026-12-27_release/; summary in test-results/summary.md; RELEASE.md and INDEX.md updated; go / no-go left to the owner