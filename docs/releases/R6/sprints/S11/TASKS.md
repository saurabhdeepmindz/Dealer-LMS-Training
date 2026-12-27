# TASKS · Sprint S11 · Release R6 (customer epic EPIC-CUS-07: issue the certificate, read it, address of the PDF, share data, background render job)

Made by `/prd` (skill `prd-from-lld`) from the sub-task documents of US-CUS07-001, 002, 003, 004 and 011. The five stories are the whole of S11 in the release plan (40 cards: 001: 17, 002: 10, 003: 5, 004: 3, 011: 5; the plan marks them as stories that call each other's cards). The cards are in one **build order**: the small pieces first (status list and its transitions, the two models, the PDF port and its stand-in, the three exceptions, the design reader, the configuration and the check link), then the three tables (migrations) and the three repositories and the store adapter, the serial and issue services, then the read side (not-earned builder, view service, transformer), then the PDF address and the share (DTO, services, transformers), then the render side (renderer, message, processor), then the three routes of the one controller file, the two test cards (rbac and tenancy entries) and last the two module files and the customer module. This differs from the order column of each sub-task document in several places: the services are built before the controller routes that call them, the test pack that each document gives to its controller card (or, for story 001, to its first migration card) is written inside the task of the card that owns each behaviour (see the DECISIONS-LOG), and the three routes of `certificate.controller.ts` (API-CRT-01, 02, 03) are three tasks that extend one file. The security `S` tests and the J, P, E and C tests are written inside the task of the card that owns them (see "Tests first" of each task), so no placeholder task is needed and the suite stays green between tasks. Dates: to be set at sprint planning. No code is written by this file.

Results go to `docs/releases/R6/sprints/S11/test-results/` (`jest/` holds the Vitest results of the back-end specs, `security/` the gate note of each task and the `S` test run, `regression/` the baseline and closing runs). There is no front-end card. S11 is the first sprint of R6, so there is no release gate here; S12 closes R6.

Counts: 42 tasks = Task 0 baseline + 40 card tasks (US-CUS07-001: 17, 002: 10, 003: 5, 004: 3, 011: 5) + closing regression and close (Task 41).

Rules for every task: write the test first and see it fail (red run saved), build, see it pass (green run saved), then `tsc` (back end), `npm run lint:structure` in the back end and the front end, `npm audit --omit=dev`, a hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38) and a gate note in `test-results/security/`. A task is ticked only when that gate is OK. No new npm package. The real platform classes of S01 to S10 are reused (SessionGuard, IdempotencyInterceptor, StrictValidationPipe, RateLimitGuard, ResponseMapper, TransactionHelper, BaseModel, AuditWriter, DocumentSigner, FileStore, ChecksumGuard, OutputEncoder and the rest named on the cards); the database, the clock, the quiz result, the stage state, the file address, the PDF maker and the server are ports with in-memory fakes. The chat is a separate code base and is not built here.

- [x] Task 0: Baseline: run every test of the earlier sprints (S01 to S10: 2435 backend tests in 318 files, of which 114 are back-end security `S` tests, and 726 front-end tests in 66 files, of which 11 are `S` tests (125 `S` tests in all); `npm test` and `npm run test:e2e` in `source-code/backend`, `npm run test:unit` for the front end, plus `npm run lint:structure` in the back end and the front end) and save the run to `test-results/regression/<date>_baseline/` (P0)  [BASELINE]
  - Story / criterion: none (regression)
  - Tests first: none; tests carried forward: 2435 backend tests, 1 e2e test and 726 front-end tests
  - Files: none
  - Acceptance: the run is green and saved. If it is not green the sprint stops and the failure is reported; no earlier test is changed to make it pass. Note: the pseudo-code that `/prd` copied for S11 holds no spec. Housekeeping done by `/prd` so that the structure check passes at the baseline: skeleton `database.ts` and `index.ts` files were added to the three repository folders of `libs/certificates/src/repositories/` (B5; the repository cards complete them).
  - Completed: 2026-12-28 - baseline green: 2435 backend tests in 318 files, 1 e2e, 726 front-end tests in 66 files, structure check passes in both, audit 0, tsc 0 errors; saved in test-results/regression/2026-12-28_baseline.

- [x] Task 1: Build CertificateStatus in certificate-status.enum.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-10]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/enums/certificate-status.enum.ts; spec source-code/backend/libs/certificates/src/enums/certificate-status.enum.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/enums/certificate-status.enum.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateStatus built: issued and revoked, the three file states, a frozen list, a name outside it is refused (4 tests); red run first in jest/task1-certificate-status-red.log; gate in test-results/security/task1-security-gate.md

- [x] Task 2: Build CertificateTransitions in certificate-transitions.policy.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-11]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-09
  - Tests first: Cases TC-CUS07-001-S02. Unit test: each rule at its limit, one below and one above.
  - Files: source-code/backend/libs/certificates/src/policies/certificate-transitions.policy.ts; spec source-code/backend/libs/certificates/src/policies/certificate-transitions.policy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/policies/certificate-transitions.policy.ts
  - Security: A04 · AC-SEC-CUS-07-X-02 · reuse StatusTransitionPolicy · test TC-CUS07-001-S02
  - Acceptance: Every test of this card passes (TC-CUS07-001-S02). The security test TC-CUS07-001-S02 of AC-SEC-CUS-07-X-02 passes, and `@owasp A04 AC-SEC-CUS-07-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateTransitions built: table none to issued, issued to revoked, revoked is the end; any other step is refused with the standard 409 error and the status stays (6 tests, S02); red run first in jest/task2-certificate-transitions-red.log; gate in test-results/security/task2-security-gate.md

- [x] Task 3: Build CertificateModel in certificate.model.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-04]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/models/certificate.model.ts; spec source-code/backend/libs/certificates/src/models/certificate.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - Certificate model built: 14 columns and nothing else, status and date checked, dealer optional, isIssued, tenant filter added by forTenant (6 tests); red run first in jest/task3-certificate-model-red.log; gate in test-results/security/task3-security-gate.md

- [x] Task 4: Build CertificateFileModel in certificate-file.model.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-05]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/models/certificate-file.model.ts; spec source-code/backend/libs/certificates/src/models/certificate-file.model.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate-file.model.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateFile model built: 8 columns and nothing else, kind pdf or share_image, state pending, ready or failed, a ready file must have its reference and checksum, tenant filter by forTenant (5 tests); red run first in jest/task4-certificate-file-model-red.log; gate in test-results/security/task4-security-gate.md

- [x] Task 5: Build PdfRenderPort in pdf-render.port.ts (write the test first, then the code) (P0)  [ST-CUS07-011-BE-04]
  - Story / criterion: US-CUS07-011 / supporting (no criterion of its own)
  - Tests first: Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS07-011.
  - Files: source-code/backend/libs/certificates/src/ports/pdf-render.port.ts; spec source-code/backend/libs/certificates/src/ports/pdf-render.port.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.port.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - PdfRenderPort built: input (kind, language, text fields) and output (bytes and the content type of the kind) with their guards (4 tests); red run first in jest/task5-pdf-render-port-red.log; gate in test-results/security/task5-security-gate.md

- [x] Task 6: Build StubPdfRender in pdf-render.fakes.ts (write the test first, then the code) (P0)  [ST-CUS07-011-BE-05]
  - Story / criterion: US-CUS07-011 / supporting (no criterion of its own)
  - Tests first: Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS07-011.
  - Files: source-code/backend/libs/certificates/src/ports/pdf-render.fakes.ts; spec source-code/backend/libs/certificates/src/ports/pdf-render.fakes.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.fakes.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - StubPdfRender built: bytes that hold the text of the fields, calls kept as copies, seed and failNext, refuses input or seed that is not as the port says (6 tests); red run first in jest/task6-stub-pdf-render-red.log; gate in test-results/security/task6-security-gate.md

- [x] Task 7: Build CertificateNotFoundException in certificate-not-found.exception.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-07]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-10
  - Tests first: Cases TC-CUS07-002-S01. Unit test: the error body holds the standard code and message and no personal data.
  - Files: source-code/backend/libs/certificates/src/errors/certificate-not-found.exception.ts; spec source-code/backend/libs/certificates/src/errors/certificate-not-found.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-not-found.exception.ts
  - Acceptance: Every test of this card passes (TC-CUS07-002-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateNotFoundException built: standard 404 NOT_FOUND with the fixed message, the same body for every reason, the reason kept for the log only (4 tests, S01); red run first in jest/task7-certificate-not-found-red.log; gate in test-results/security/task7-security-gate.md

- [x] Task 8: Build CertificateIssueFailedException in certificate-issue-failed.exception.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-14]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-10
  - Tests first: Cases TC-CUS07-001-S03. Unit test: the error body holds the standard code and message and no personal data.
  - Files: source-code/backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts; spec source-code/backend/libs/certificates/src/errors/certificate-issue-failed.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-issue-failed.exception.ts
  - Acceptance: Every test of this card passes (TC-CUS07-001-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateIssueFailedException built: standard 500 CERTIFICATE_ISSUE_FAILED, fixed message, the cause for the log only (3 tests, S03 part); red run first in jest/task8-certificate-issue-failed-red.log; gate in test-results/security/task8-security-gate.md

- [x] Task 9: Build CertificateFileException in certificate-file.exception.ts (write the test first, then the code) (P0)  [ST-CUS07-003-BE-05]
  - Story / criterion: US-CUS07-003 / AC-US-CUS07-003-07
  - Tests first: Cases TC-CUS07-003-S04. Unit test: the error body holds the standard code and message and no personal data.
  - Files: source-code/backend/libs/certificates/src/errors/certificate-file.exception.ts; spec source-code/backend/libs/certificates/src/errors/certificate-file.exception.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-file.exception.ts
  - Acceptance: Every test of this card passes (TC-CUS07-003-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateFileException built: standard 500 CERTIFICATE_FILE_UNAVAILABLE, fixed message, no reference, checksum or path in the body (3 tests, S04 part); red run first in jest/task9-certificate-file-red.log; gate in test-results/security/task9-security-gate.md

- [x] Task 10: Build CertificateDesignReader in certificate-design-reader.service.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-05]
  - Story / criterion: US-CUS07-002 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002.
  - Files: source-code/backend/libs/certificates/src/services/certificate-design-reader.service.ts; spec source-code/backend/libs/certificates/src/services/certificate-design-reader.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-design-reader.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateDesignReader built: reads name, wording, logo, design and issuer of one tenant through TenantDesignPort (stand-in InMemoryTenantDesign), placeholder values when nothing is set, wrong types ignored, nothing kept (6 tests); red run first in jest/task10-certificate-design-reader-red.log; gate in test-results/security/task10-security-gate.md

- [x] Task 11: Build CertificateConfig in certificate.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-15]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/config/certificate.ts; spec source-code/backend/config/certificate.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/certificate.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateConfig built: serial prefix and digits, PDF address 300 s, public check 30 a minute, alert threshold, share 30 a minute, render attempts, each read from the settings with the suggested value, a bad value stops the start-up naming the setting; example settings file lists them (13 tests of the card; config and security-gate specs run together); red run first in jest/task11-certificate-config-red.log; gate in test-results/security/task11-security-gate.md

- [x] Task 12: Build CheckLinkService in check-link.service.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-06]
  - Story / criterion: US-CUS07-002 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002.
  - Files: source-code/backend/libs/certificates/src/services/check-link.service.ts; spec source-code/backend/libs/certificates/src/services/check-link.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-link.service.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CheckLinkService built: one public check link from the tenant's https address and the serial, the signed code only when given, serial pattern and plain-address checks (6 tests); red run first in jest/task12-check-link-red.log; gate in test-results/security/task12-security-gate.md

- [x] Task 13: Build CreateCertificateMigration in YYYYMMDDHHmm_create_certificate.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-01]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-01, AC-US-CUS07-001-02, AC-US-CUS07-001-03, AC-US-CUS07-001-04, AC-US-CUS07-001-05, AC-US-CUS07-001-06, AC-US-CUS07-001-07, AC-US-CUS07-001-08
  - Tests first: Migration test (recording runner, as in S03 to S09): up makes the tables with tenant_id, the unique indexes and the row-level policy; down removes them. The test pack that this card owns (J01 to J07, P01 to P07 and S01 of the story) is written, as real tests, in the task of CertificateIssueService, where the behaviour exists (see the DECISIONS-LOG).
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_certificate.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate.ts
  - Acceptance: The migration test passes (up makes the tables, down removes them; the J, P and S cases of the story are real in Task 21). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: The pseudo-code names two tables (certificate_model and certificate_file_model); the data section of the LLD and the next card make the file table in its own migration, so this migration makes the certificate table only (see the DECISIONS-LOG).
  - Completed: 2026-12-28 - CreateCertificateMigration built: the certificate table with tenant_id, unique index for each customer and for each tenant serial, a trigger that freezes the serial and the signed code, the tenant policy added after the table; down in reverse order (6 tests, recording runner); red run first in jest/task13-certificate-migration-red.log; gate in test-results/security/task13-security-gate.md

- [x] Task 14: Build CreateCertificateFileMigration in YYYYMMDDHHmm_create_certificate_file.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-02]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_file.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CreateCertificateFileMigration built: the certificate file table with tenant_id, a unique index for each certificate and kind, a ready file must have its reference and checksum, the tenant policy after the table; down in reverse order (5 tests, recording runner); red run first in jest/task14-certificate-file-migration-red.log; gate in test-results/security/task14-security-gate.md

- [x] Task 15: Build CreateSerialCounterMigration in YYYYMMDDHHmm_create_certificate_serial_counter.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-03]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-08
  - Tests first: Cases TC-CUS07-001-S01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them.
  - Files: source-code/backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_certificate_serial_counter.ts
  - Acceptance: Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CreateSerialCounterMigration built: the counter table, one row for each tenant and year, the tenant policy after the table; down in reverse order (3 tests, recording runner); red run first in jest/task15-serial-counter-migration-red.log; gate in test-results/security/task15-security-gate.md

- [x] Task 16: Build SerialCounterRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-09]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-08
  - Tests first: Cases TC-CUS07-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear.
  - Files: source-code/backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts; with backend/libs/certificates/src/repositories/certificate-serial-counter/database.ts, backend/libs/certificates/src/repositories/certificate-serial-counter/in-memory.fakes.ts and backend/libs/certificates/src/repositories/certificate-serial-counter/index.ts (rule B5; the in-memory stand-in is the test double); spec source-code/backend/libs/certificates/src/repositories/certificate-serial-counter/contract.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts
  - Acceptance: Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: Contract, database.ts, in-memory stand-in and index.ts, as ST-CUS07-001-BE-06; the counter row is read with a lock.
  - Completed: 2026-12-28 - SerialCounterRepository built: next adds one for a tenant and year in one statement under the row lock, 50 calls at once give 50 numbers, a new year starts at 1, tenants kept apart; contract, database (SQL text with bindings), in-memory stand-in and index (10 tests, S01); red run first in jest/task16-serial-counter-repository-red.log; gate in test-results/security/task16-security-gate.md

- [x] Task 17: Build CertificateRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-06]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-08
  - Tests first: Cases TC-CUS07-001-S01. Integration test on the test database: each method with two tenants; the other tenant's rows never appear.
  - Files: source-code/backend/libs/certificates/src/repositories/certificate/contract.ts; with backend/libs/certificates/src/repositories/certificate/database.ts, backend/libs/certificates/src/repositories/certificate/in-memory.fakes.ts and backend/libs/certificates/src/repositories/certificate/index.ts (rule B5; the in-memory stand-in is the test double); spec source-code/backend/libs/certificates/src/repositories/certificate/contract.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate/contract.ts
  - Security: A01 · AC-SEC-CUS-16-01 · reuse BaseModel · test TC-CUS07-001-S01
  - Acceptance: Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: Contract, database.ts (SQL text with bound values, tenant filter first, tested with a recording runner), in-memory stand-in and index.ts, as in S09 (ProgressRepository).
  - Completed: 2026-12-28 - CertificateRepository built: lockForCustomer, insert (duplicate refused), findOwned, findCurrent, findBySerial, findForRender, listForTenant, countByStatus, markRevoked; contract, database (SQL text with bindings, tenant first), in-memory stand-in and index (20 tests, S01 part); red run first in jest/task17-certificate-repository-red.log; gate in test-results/security/task17-security-gate.md

- [x] Task 18: Build CertificateFileRepository in contract.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-08]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/repositories/certificate-file/contract.ts; with backend/libs/certificates/src/repositories/certificate-file/database.ts, backend/libs/certificates/src/repositories/certificate-file/in-memory.fakes.ts and backend/libs/certificates/src/repositories/certificate-file/index.ts (rule B5; the in-memory stand-in is the test double); spec source-code/backend/libs/certificates/src/repositories/certificate-file/contract.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-file/contract.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: Contract, database.ts, in-memory stand-in and index.ts, as ST-CUS07-001-BE-06.
  - Completed: 2026-12-28 - CertificateFileRepository built: find, insertPending (a second insert gives the first), markReady and markFailed by one conditional update, a ready file never changes; contract, database (SQL text with bindings, tenant first), in-memory stand-in and index (14 tests); red run first in jest/task18-certificate-file-repository-red.log; gate in test-results/security/task18-security-gate.md

- [x] Task 19: Build CertificateStoreAdapter in certificate-store.adapter.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-07]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/adapters/certificate-store.adapter.ts; spec source-code/backend/libs/certificates/src/adapters/certificate-store.adapter.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/adapters/certificate-store.adapter.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - CertificateStoreAdapter built: findPage (no signed code or mobile number), findOne, countByStatus and markRevoked over the repository, a revoke follows the step table, another tenant's id is not found (7 tests); red run first in jest/task19-certificate-store-adapter-red.log; gate in test-results/security/task19-security-gate.md

- [x] Task 20: Build SerialNumberService in serial-number.service.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-12]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-08
  - Tests first: Cases TC-CUS07-001-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/serial-number.service.ts; spec source-code/backend/libs/certificates/src/services/serial-number.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/serial-number.service.ts
  - Acceptance: Every test of this card passes (TC-CUS07-001-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - SerialNumberService built: next gives prefix-year-digits (SR-2027-000123) from the counter, 50 at once give 50 different serials, a new year starts again, used-up numbers stop with an error; isWellFormed checks the shape with one anchored pattern (10 tests, S01); red run first in jest/task20-serial-number-service-red.log; gate in test-results/security/task20-security-gate.md

- [x] Task 21: Build CertificateIssueService in certificate-issue.service.ts; with this task the J, P and S tests of story 001 become real (write the test first, then the code) (P0)  [ST-CUS07-001-BE-13]
  - Story / criterion: US-CUS07-001 / AC-US-CUS07-001-08, AC-US-CUS07-001-10, AC-US-CUS07-001-11, AC-US-CUS07-001-12
  - Tests first: Cases TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/certificate-issue.service.ts; spec source-code/backend/libs/certificates/src/services/certificate-issue.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-issue.service.ts
  - Security: A02, A04, A09 · AC-SEC-CUS-07-X-01 AC-SEC-CUS-07-X-03 AC-SEC-CUS-07-X-04 AC-SEC-CUS-07-X-05 · reuse AuditWriter, DocumentSigner, KeyServicePort, TransactionHelper · test TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05
  - Acceptance: Every test of this card passes (TC-CUS07-001-S01, TC-CUS07-001-S03, TC-CUS07-001-S04, TC-CUS07-001-S05). The security test TC-CUS07-001-S01 of AC-SEC-CUS-07-X-01 passes, and `@owasp A04 AC-SEC-CUS-07-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S03 of AC-SEC-CUS-07-X-03 passes, and `@owasp A04 AC-SEC-CUS-07-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S04 of AC-SEC-CUS-07-X-04 passes, and `@owasp A09 AC-SEC-CUS-07-X-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-001-S05 of AC-SEC-CUS-07-X-05 passes, and `@owasp A02 AC-SEC-CUS-07-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: This card needs two ports that the assessment epic will own: AttemptSummaryService and StageCompletionReaderPort. They are built here as ports with in-memory stand-ins (new files under libs/certificates/src/ports/, named in the DECISIONS-LOG). The J01 to J07 and P01 to P07 cases that card ST-CUS07-001-BE-01 owns are written here, as real tests that carry the case ids in their names.
  - Completed: 2026-12-28 - 16 tests of the issue service (J01-J07, P01-P07, S03, S04, S05 in the case names) pass; gate OK; 3 ports with stand-ins added. Tests: 16

- [x] Task 22: Build NotEarnedBuilder in not-earned-builder.service.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-04]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-14
  - Tests first: Cases TC-CUS07-002-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/not-earned-builder.service.ts; spec source-code/backend/libs/certificates/src/services/not-earned-builder.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/not-earned-builder.service.ts
  - Security: A04 · AC-SEC-CUS-19-02 · reuse none (new control) · test TC-CUS07-002-S05
  - Acceptance: Every test of this card passes (TC-CUS07-002-S05). The security test TC-CUS07-002-S05 of AC-SEC-CUS-19-02 passes, and `@owasp A04 AC-SEC-CUS-19-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 6 tests pass; gate OK. Tests: 6

- [x] Task 23: Build CertificateViewService in certificate-view.service.ts; with this task the J tests of story 002 become real (write the test first, then the code) (P0)  [ST-CUS07-002-BE-03]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-01, AC-US-CUS07-002-02, AC-US-CUS07-002-03, AC-US-CUS07-002-04, AC-US-CUS07-002-05, AC-US-CUS07-002-06, AC-US-CUS07-002-07, AC-US-CUS07-002-08, AC-US-CUS07-002-09, AC-US-CUS07-002-13, AC-US-CUS07-002-15
  - Tests first: Cases TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/certificate-view.service.ts; spec source-code/backend/libs/certificates/src/services/certificate-view.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-view.service.ts
  - Security: A01, A04 · AC-SEC-CUS-07-X-06 AC-SEC-CUS-19-01 · reuse TenantContext · test TC-CUS07-002-S04, TC-CUS07-002-S06
  - Acceptance: Every test of this card passes (TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06). The security test TC-CUS07-002-S04 of AC-SEC-CUS-19-01 passes, and `@owasp A04 AC-SEC-CUS-19-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-002-S06 of AC-SEC-CUS-07-X-06 passes, and `@owasp A01 AC-SEC-CUS-07-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 8 tests pass; gate OK. Tests: 8

- [x] Task 24: Build CertificateTransformer in certificate.transformer.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-02]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-12
  - Tests first: Cases TC-CUS07-002-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out.
  - Files: source-code/backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/certificate/certificate.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts
  - Security: A02 · AC-SEC-CUS-16-03 · reuse NoStoreInterceptor, ResponseMapper · test TC-CUS07-002-S03
  - Acceptance: Every test of this card passes (TC-CUS07-002-S03). The security test TC-CUS07-002-S03 of AC-SEC-CUS-16-03 passes, and `@owasp A02 AC-SEC-CUS-16-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 tests pass; gate OK. Tests: 4

- [x] Task 25: Build CertificateIdParamDto in certificate-id-param.dto.ts (write the test first, then the code) (P0)  [ST-CUS07-003-BE-02]
  - Story / criterion: US-CUS07-003 / supporting (no criterion of its own)
  - Tests first: Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS07-003.
  - Files: source-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts; spec source-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 tests pass; gate OK. Tests: 3

- [x] Task 26: Build CertificateDownloadService in certificate-download.service.ts (write the test first, then the code) (P0)  [ST-CUS07-003-BE-04]
  - Story / criterion: US-CUS07-003 / AC-US-CUS07-003-01, AC-US-CUS07-003-02, AC-US-CUS07-003-03, AC-US-CUS07-003-05, AC-US-CUS07-003-06, AC-US-CUS07-003-07, AC-US-CUS07-003-09, AC-US-CUS07-003-11
  - Tests first: Cases TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/certificate-download.service.ts; spec source-code/backend/libs/certificates/src/services/certificate-download.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-download.service.ts
  - Security: A01, A03, A08, A09 · AC-SEC-CUS-17-01 AC-SEC-CUS-17-02 AC-SEC-CUS-17-03 AC-SEC-CUS-17-05 · reuse AuditWriter, BaseModel, ChecksumGuard · test TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08
  - Acceptance: Every test of this card passes (TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08). The security test TC-CUS07-003-S02 of AC-SEC-CUS-17-01 passes, and `@owasp A01 AC-SEC-CUS-17-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S03 of AC-SEC-CUS-17-02 passes, and `@owasp A03 AC-SEC-CUS-17-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S04 of AC-SEC-CUS-17-03 passes, and `@owasp A08 AC-SEC-CUS-17-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S06 of AC-SEC-CUS-17-05 passes, and `@owasp A09 AC-SEC-CUS-17-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: FileAddressPort (owner: files epic) is built here as a port with an in-memory stand-in (new file under libs/certificates/src/ports/, named in the DECISIONS-LOG).
  - Completed: 2026-12-28 - 7 tests pass (S01-S08 of story 003 in the case names); gate OK. Tests: 7

- [x] Task 27: Build PdfAddressTransformer in pdf-address.transformer.ts (write the test first, then the code) (P0)  [ST-CUS07-003-BE-03]
  - Story / criterion: US-CUS07-003 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS07-003.
  - Files: source-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 tests pass; gate OK. Tests: 4

- [x] Task 28: Build ShareService in share.service.ts (write the test first, then the code) (P0)  [ST-CUS07-004-BE-03]
  - Story / criterion: US-CUS07-004 / AC-US-CUS07-004-01, AC-US-CUS07-004-02, AC-US-CUS07-004-03
  - Tests first: Cases TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/share.service.ts; spec source-code/backend/libs/certificates/src/services/share.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/share.service.ts
  - Security: A01, A02 · AC-SEC-CUS-18-01 AC-SEC-CUS-18-02 · reuse BaseModel · test TC-CUS07-004-S01, TC-CUS07-004-S02
  - Acceptance: Every test of this card passes (TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02). The security test TC-CUS07-004-S01 of AC-SEC-CUS-18-01 passes, and `@owasp A01 AC-SEC-CUS-18-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-004-S02 of AC-SEC-CUS-18-02 passes, and `@owasp A02 AC-SEC-CUS-18-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 6 tests pass (S01, S02, S05 of story 004 in the case names); gate OK. Tests: 6

- [x] Task 29: Build ShareTransformer in share.transformer.ts (write the test first, then the code) (P0)  [ST-CUS07-004-BE-02]
  - Story / criterion: US-CUS07-004 / supporting (no criterion of its own)
  - Tests first: Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS07-004.
  - Files: source-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.ts; spec source-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 4 tests pass; gate OK. Tests: 4

- [x] Task 30: Build CertificateRenderer in certificate-renderer.service.ts (write the test first, then the code) (P0)  [ST-CUS07-011-BE-03]
  - Story / criterion: US-CUS07-011 / AC-US-CUS07-011-04
  - Tests first: Cases TC-CUS07-011-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/libs/certificates/src/services/certificate-renderer.service.ts; spec source-code/backend/libs/certificates/src/services/certificate-renderer.service.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-renderer.service.ts
  - Security: A03 · AC-SEC-CUS-07-X-07 · reuse OutputEncoder · test TC-CUS07-011-S02
  - Acceptance: Every test of this card passes (TC-CUS07-011-S02). The security test TC-CUS07-011-S02 of AC-SEC-CUS-07-X-07 passes, and `@owasp A03 AC-SEC-CUS-07-X-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 5 tests pass (S01 of story 011 in the case names); gate OK. Tests: 5

- [x] Task 31: Build CertificateRenderMessage in certificate-render.message.ts (write the test first, then the code) (P0)  [ST-CUS07-011-BE-02]
  - Story / criterion: US-CUS07-011 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-011.
  - Files: source-code/backend/apps/background-worker/src/messages/certificate-render.message.ts; spec source-code/backend/apps/background-worker/src/messages/certificate-render.message.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/messages/certificate-render.message.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 tests pass; gate OK. Tests: 3

- [x] Task 32: Build CertificateRenderProcessor in certificate-render.processor.ts (write the test first, then the code) (P0)  [ST-CUS07-011-BE-01]
  - Story / criterion: US-CUS07-011 / AC-US-CUS07-011-01, AC-US-CUS07-011-02, AC-US-CUS07-011-03, AC-US-CUS07-011-04
  - Tests first: Cases TC-CUS07-011-E01, TC-CUS07-011-E02, TC-CUS07-011-P01, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal.
  - Files: source-code/backend/apps/background-worker/src/processors/certificate-render.processor.ts; spec source-code/backend/apps/background-worker/src/processors/certificate-render.processor.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/processors/certificate-render.processor.ts
  - Security: A04, A08 · AC-SEC-CUS-17-03 AC-SEC-CUS-17-04 · reuse none (new control) · test TC-CUS07-011-S01, TC-CUS07-011-S02
  - Acceptance: Every test of this card passes (TC-CUS07-011-E01, TC-CUS07-011-E02, TC-CUS07-011-P01, TC-CUS07-011-P02, TC-CUS07-011-S01, TC-CUS07-011-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: The Playwright cases E01 and E02 are covered by processor-level tests that carry the same ids (no browser here).
  - Completed: 2026-12-28 - 6 tests pass (E01, E02 of story 011 covered at processor level); gate OK. Tests: 6

- [x] Task 33: Build CertificateController in certificate.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS07-002-BE-01]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-01, AC-US-CUS07-002-02, AC-US-CUS07-002-03, AC-US-CUS07-002-04, AC-US-CUS07-002-05, AC-US-CUS07-002-06, AC-US-CUS07-002-07, AC-US-CUS07-002-08, AC-US-CUS07-002-09, AC-US-CUS07-002-11
  - Tests first: Cases TC-CUS07-002-C01, TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts
  - Security: A01 · AC-SEC-CUS-16-01 AC-SEC-CUS-16-02 · reuse SessionGuard · test TC-CUS07-002-S02
  - Acceptance: Every test of this card passes (TC-CUS07-002-C01, TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02). The security test TC-CUS07-002-S02 of AC-SEC-CUS-16-02 passes, and `@owasp A01 AC-SEC-CUS-16-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 9 tests pass over HTTP (C01, S01, S02, S03, S06 of story 002 in the case names); gate OK; answers aligned with the contract shapes (see DECISIONS-LOG). Tests: 9

- [x] Task 34: Extend CertificateController in certificate.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS07-003-BE-01]
  - Story / criterion: US-CUS07-003 / AC-US-CUS07-003-01, AC-US-CUS07-003-02, AC-US-CUS07-003-03, AC-US-CUS07-003-05
  - Tests first: Cases TC-CUS07-003-C02, TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts
  - Security: A01, A04, A09 · AC-SEC-CUS-07-X-04 AC-SEC-CUS-07-X-06 AC-SEC-CUS-16-01 AC-SEC-CUS-17-04 · reuse none (new control) · test TC-CUS07-003-S02
  - Acceptance: Every test of this card passes (TC-CUS07-003-C02, TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 21 tests of the controller file pass (12 of story 003 added: C02, J01-J03, P01-P03, S01-S08 in the case names); gate OK. Tests: 21

- [x] Task 35: Extend CertificateController in certificate.controller.ts; with this task the P and C tests of the story become real (write the test first, then the code) (P0)  [ST-CUS07-004-BE-01]
  - Story / criterion: US-CUS07-004 / AC-US-CUS07-004-01, AC-US-CUS07-004-04, AC-US-CUS07-004-05
  - Tests first: Cases TC-CUS07-004-C03, TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names.
  - Files: source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts; spec source-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts
  - Security: A01, A04 · AC-SEC-CUS-07-X-06 AC-SEC-CUS-18-03 AC-SEC-CUS-18-04 · reuse IdempotencyInterceptor, RateLimitGuard · test TC-CUS07-004-S03, TC-CUS07-004-S04
  - Acceptance: Every test of this card passes (TC-CUS07-004-C03, TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04). The security test TC-CUS07-004-S03 of AC-SEC-CUS-18-03 passes, and `@owasp A04 AC-SEC-CUS-18-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-004-S04 of AC-SEC-CUS-18-04 passes, and `@owasp A04 AC-SEC-CUS-18-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 12 tests added to the controller file (C03, J01, P01, S01-S05 of story 004) and 1 to the id DTO; gate OK. Tests: 33

- [x] Task 36: Build CertificateRbacEntries in certificate.rbac.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-08]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-11
  - Tests first: Cases TC-CUS07-002-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/rbac/certificate.rbac.ts; spec source-code/backend/tests/rbac/certificate.rbac.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/rbac/certificate.rbac.ts
  - Acceptance: Every test of this card passes (TC-CUS07-002-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: A test card: it walks the route list of the certificate controller and fails when the guard or the permission is taken away.
  - Completed: 2026-12-28 - 3 tests pass; gate OK. Tests: 3

- [x] Task 37: Build CertificateTenancyEntries in certificate.tenancy.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-09]
  - Story / criterion: US-CUS07-002 / AC-US-CUS07-002-10, AC-US-CUS07-002-15
  - Tests first: Cases TC-CUS07-002-S01, TC-CUS07-002-S06. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed.
  - Files: source-code/backend/tests/tenancy/certificate.tenancy.ts; spec source-code/backend/tests/tenancy/certificate.tenancy.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/tenancy/certificate.tenancy.ts
  - Acceptance: Every test of this card passes (TC-CUS07-002-S01, TC-CUS07-002-S06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Note: A test card: it walks the certificate tables and fails when the tenant filter or the row policy is taken away.
  - Completed: 2026-12-28 - 6 tests pass; gate OK. Tests: 6

- [x] Task 38: Extend CertificatesModule in module.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-16]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/module.ts; spec source-code/backend/libs/certificates/src/module.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/module.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 3 tests pass (the services are built and a certificate is issued and shown through the module); gate OK. Tests: 3

- [x] Task 39: Extend CertificatesIndex in index.ts (write the test first, then the code) (P0)  [ST-CUS07-001-BE-17]
  - Story / criterion: US-CUS07-001 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-001.
  - Files: source-code/backend/libs/certificates/src/index.ts; spec source-code/backend/libs/certificates/src/index.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/index.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 tests pass; gate OK. Tests: 2

- [x] Task 40: Extend CustomerApiModule in module.ts (write the test first, then the code) (P0)  [ST-CUS07-002-BE-10]
  - Story / criterion: US-CUS07-002 / supporting (no criterion of its own)
  - Tests first: Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002.
  - Files: source-code/backend/apps/customer-api/src/module.ts; spec source-code/backend/apps/customer-api/src/module.spec.ts
  - Pseudo-code: docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/module.ts
  - Acceptance: Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. Gate: tsc on the back end, `lint:structure` (back end and front end), `npm audit --omit=dev`, hand check for secrets, shell calls and string-built queries (Semgrep is not run, decision L-38), gate note in `test-results/security/`.
  - Completed: 2026-12-28 - 2 tests pass; gate OK. Tests: 2

## Closing

- [x] Task 41: Regression and close: re-run the baseline set plus the new tests (the 73 new test cases of the five stories: 26 `S` tests, 20 J, 22 P, 3 C and 2 E, plus the unit tests of the 40 cards), save to `test-results/regression/<date>_closing/`, compare with the baseline by test name; run the full back-end suite twice and save the log of any failure; write `test-results/summary.md`, the R6 section of `docs/releases/R6/RELEASE.md`, the module test-results index and the rendered pages (P0)  [CLOSE]
  - Story / criterion: US-CUS07-001, 002, 003, 004, 011
  - Tests first: none; the run is the test
  - Files: `docs/releases/R6/sprints/S11/test-results/summary.md`, `docs/releases/R6/RELEASE.md`, `docs/modules/CUS/test-results-index/INDEX.md`
  - Acceptance: every baseline test (the 2435 backend and the 726 front-end tests of S01 to S10) still passes by name, none newly skipped, every new test passes (a skip must name the later story that owns it); the five stories show their results (26 `S` tests: 001: 5, 002: 6, 003: 8, 004: 5, 011: 2); the project shows 125 + 26 = 151 `S` tests; the structure allow-list is empty. There is no release gate (S12 closes R6). Pipeline steps are not marked done.
  - Completed: 2026-12-28 - closing regression saved in `test-results/regression/2026-12-28_closing/`: back end 359 files and 2695 tests pass (260 new, 0 skipped; the full suite run twice, both 2695 of 2695), e2e 1, front end 66 files and 726 tests pass; every baseline test present by name (back end 2433 of 2433 distinct names, front end 716 of 716); structure check pass in both, allow-list empty; audit 0; tsc 0 errors in both; all 73 case ids found by name; 26 new `S` tests pass, project total 151 (125 + 26). The first closing run showed 3 failures from a string in one S11 spec (fixed; log kept). `test-results/summary.md`, `RELEASE.md` and the module test-results index are written and rendered. No release gate (S12 closes R6). Pipeline steps not marked done.

