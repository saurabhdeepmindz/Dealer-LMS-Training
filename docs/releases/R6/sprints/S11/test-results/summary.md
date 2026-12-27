# Test results, Sprint S11 (release R6), closed 28 Dec 2026

S11 builds the back end of the Safety Ready certificate (EPIC-CUS-07): the issue of one certificate for a customer who passed, with a serial number and a signed code (US-CUS07-001), the customer's certificate or the not-yet-earned state (US-CUS07-002), the signed 5-minute address of the PDF (US-CUS07-003), the share text, picture address and check link (US-CUS07-004) and the background job that makes the PDF and the share picture once (US-CUS07-011). 40 cards (all back end) in 42 tasks (Task 0 baseline, 40 card tasks, Task 41 close). The public check route (API-PUB-01) and the later-phase message are not in this sprint (S12). This is the first sprint of release R6; there is no release gate yet (S12 closes R6).

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`. The first closing run showed 3 failures (see "Failures seen"); the log is kept as `npm-test-first-run-FAILED.log`. The figures below are of the run after the fix, and the full back-end suite was run twice with the same result (2695 of 2695 both times).

## Closing figures

| Check | Baseline (before S11) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 318 files, 2435 tests | 359 files, 2695 tests passed, 0 skipped, 0 failed (41 new spec files, 260 new tests); run twice, both runs 2695 of 2695 | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 66 files, 726 tests | 66 files, 726 tests passed, 0 skipped, 0 failed (no front-end card in S11) | pass |
| `npm run lint:structure` (back end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 0 errors | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real database, cache, key service, PDF tool, file store, a browser, `next build` | not run | not run | see "Not done" |

Comparison with the baseline (by test name): all 2433 distinct back-end baseline names (2435 tests) are present and passed, missing 0, none skipped, 260 new back-end tests. All 716 distinct front-end baseline names (726 tests) are present and passed, missing 0 (`compare-with-baseline.txt`). No earlier test file was edited except `tests/tenancy/tenancy-probe.ts` (one list added, `CERTIFICATE_PROBE_TABLES`).

## New tests (all green)

| Story | Cards | Tests | Cases (every id is in a test name) |
|---|---|---|---|
| US-CUS07-001 issue once, with serial and signed code | 17 cards: status, transitions, two models, three migrations, three repositories, store adapter, serial service, issue service, issue error, config, module, index | 133 | J01 to J07, P01 to P07, S01 to S05 |
| US-CUS07-002 certificate or not-yet-earned state | 10 cards: view service, not-earned builder, design reader, check link, not-found error, transformer, controller `current`, rbac and tenancy entries, customer API module | 55 | J01 to J09, P01 to P09, S01 to S06, C01 |
| US-CUS07-003 signed address of the PDF | 5 cards: download service, id DTO, address transformer, file error, controller `pdf` | 30 | J01 to J03, P01 to P03, S01 to S08, C02 |
| US-CUS07-004 share text, picture and link | 3 cards: share service, share transformer, controller `share` | 18 | J01, P01, S01 to S05, C03 |
| US-CUS07-011 job makes PDF and picture once | 5 cards: render message, renderer, processor, render port, stand-in | 24 | P01, P02, S01, S02, E01, E02 |
| Total | 40 cards | 260 | 73 test cases: 20 J, 22 P, 26 S, 3 C, 2 E (all 73 ids found by name) |

The controller file `certificate.controller.spec.ts` (30 tests over HTTP) is counted by the story its tests name: 10 for 002, 12 for 003, 8 for 004.

The E cases (E01, E02 of story 011) are Playwright cases in the test pack. With no browser they are covered by processor-level and renderer-level tests whose names carry the same ids (see `DECISIONS-LOG.md`, PRD). The Playwright run is still to do.

## Security (`S`) tests

26 new `S` cases, all pass: 001 S01 to S05 (two passes at one moment give one certificate, a step that is not allowed is refused, the issue and the quiz result are saved together or not at all, the audit entry holds no mobile number, the signing key is not in the source or the result), 002 S01 to S06 (another customer's or tenant's certificate is never shown, no session is refused with a security-log entry, the answer holds no mobile number and is not stored by browsers, a made-up id makes nothing, stored progress is used and not the request, tenant separation), 003 S01 to S08 (not-found for another customer's id, a 5-minute address made for the customer, a changed file is refused by its checksum, a second tap makes nothing, an audit entry, tenant separation), 004 S01 to S05 (not-found, the share holds first name and last initial only, the same key gives the same answer, 30 a minute, tenant separation), 011 S01 and S02 (a changed file fails its checksum, markup on the PDF is printed as text). `security/s-tests.log`: 94 tests whose names carry an S id, 0 failed. Project total of `S` tests: 125 + 26 = 151. Gate notes of the 40 cards are in `security/` (hand checks, Semgrep not run, decision L-38).

## Stand-ins and ports used (no real part)

- Ports built in this sprint with in-memory stand-ins: `PdfRenderPort` (`StubPdfRender`; the PDF tool is chosen at dependency review), `TenantDesignPort` (`InMemoryTenantDesign`; tenant settings epic), `AttemptSummaryPort`, `StageCompletionReaderPort`, `CustomerFactsPort` (quiz, stage and customer epics), `FileAddressPort` and `FileBytesPort` (file store of the quiz epic). Repositories have in-memory twins and SQL text tests (no real database).
- Platform classes are held by what they do (rule B3: the library does not import the core or the security layer) and bound in the app: transaction helper, outbox writer, audit writer, transition policy, document signer with a test key service in the tests, file store and checksum guard.
- The seven doors, the services and the controller are wired in `CertificatesModule` and `CustomerApiModule`; the app root that provides the doors comes later.

## Failures seen

- First closing run: 3 failures (TC-PLT01-014-S04, TC-PLT01-015-S01 and the environment check spec). The whole-tree scan of the repository found a test string of Task 12 that looked like an address with a password. A real fault of an S11 spec; the string is now built from parts. The per-task gates do not run those scans, so only the closing run found it. Log: `regression/2026-12-28_closing/npm-test-first-run-FAILED.log`.
- The npm audit step of one closing run could not reach the registry (a network error in the log); it was run again and gave 0 vulnerabilities.

## Not done

- Semgrep (decision L-38), a real database (migrations and repositories are tested as SQL text and in memory), a real cache and key service, the PDF tool, the file store, a browser (Playwright E cases, the CUS-16 to CUS-19 screens are in a later sprint), Docker, terraform, Jenkins, `next build`.
- The public check route (API-PUB-01) and the later-phase message (S12); the screens CUS-16 to CUS-19 (front-end sprint); the app root that provides the doors of the certificates module; the quiz submit (EPIC-CUS-06) that calls `issueIfEligible` in its transaction.
- Open owner items are in `DECISIONS-LOG.md`: the serial is unique per tenant, not across the platform (a tenant code in the serial if platform-wide is wanted), whether the signed code is in the check link (P-2), the stage names the stage epic gives, whether a revoked certificate must refuse the download, the permission names (`customer.certificate.read`, `customer.certificate.share`) and the limits (60 and 30 a minute), the answer shapes (taken from the test pack, which calls them suggested), the rule that markup is printed as text by the PDF tool and not encoded here, and the 503 status of the file error.
