# PRD · Sprint S11 · Release R6

**Version 0.1** · 28 Dec 2026 · Draft for sprint planning · Dates: to be set at sprint planning  
Made by `/prd` (prd-from-lld) from the stories, the LLD and the sub-task documents. Colours: {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Overview

Sprint S11 is the first sprint of release R6 (release plan `docs/releases/RELEASE-PLAN-v0.2.md`, phase 1, customer epics). It builds the whole back end of the Safety Ready certificate, EPIC-CUS-07 (certificate, sharing and public check page), except the public check route and the later-phase message: the platform issues the certificate once for a customer with a serial number and a signed code (US-CUS07-001), gives the customer's certificate or the not-yet-earned state (API-CRT-01, US-CUS07-002), gives a signed time-limited address of the PDF (API-CRT-02, US-CUS07-003), gives the share text, picture and public check link (API-CRT-03, US-CUS07-004), and a background job makes the PDF and the share image once (US-CUS07-011). The five stories call each other's cards (the plan marks them "same sprint, built first"), so they stay in one sprint; the sprint has 40 cards, over the 32 cards of a normal sprint (decision D2 of the plan: the longer sprint is accepted). All 40 cards are back end; there is no screen in S11. The public check (US-CUS07-005, S28), the three later-phase screens and the certificate screens (S28, S29), the WhatsApp message (US-CUS07-012, S28) and the menu (US-CUS02-007, S12) are not built here; the chat is a separate code base and is not built. S11 is the first sprint of R6; S12 follows and closes the release.

| Item | Value |
|---|---|
| Release | R6 (S11, S12), opened by this sprint |
| Epic | EPIC-CUS-07 Safety Ready certificate, sharing and public check page |
| Stories | US-CUS07-001, US-CUS07-002, US-CUS07-003, US-CUS07-004, US-CUS07-011 |
| Cards | 40, all back end: 001: 17, 002: 10, 003: 5, 004: 3, 011: 5 |
| New test cases | 73 (001: 19, 002: 25, 003: 15, 004: 8, 011: 6); 26 are security `S` tests (001: S01 to S05, 002: S01 to S06, 003: S01 to S08, 004: S01 to S05, 011: S01 and S02); by kind 20 J, 22 P, 26 S, 3 C and 2 E |
| Tests carried forward | 2435 backend tests (318 files), 1 e2e test and 726 front-end tests (66 files) of S01 to S10; 125 of them `S` tests |
| Screens | none (the screens of the epic are CUS-16 to CUS-19 and CUS-24, built in S28 and S29) |
| Dates | to be set at sprint planning |

## 2. Goals (acceptance criteria)

The cards named in the last column are the cards of the sub-task documents (`docs/modules/CUS/subtasks/EPIC-CUS-07/SUBTASKS-US-CUS07-001`, `002`, `003`, `004`, `011`), shortened to their number (BE-01 is the card ST-CUS07-<story>-BE-01 of the story's own table). {blue}Which card makes a plain criterion pass is a suggestion of those documents; some security criteria name no card (they are proved by the card that owns the control, see the TASKS).{/blue} The two Playwright cases of story 011 (E01 and E02, named on card BE-01 and not in the criteria table of the document) are covered here by tests at the processor level that carry the same case ids; the Playwright run is not made (no browser).

### US-CUS07-001 · Platform issues the Safety Ready certificate once, with a serial number and a signed code

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS07-001-01 | AC-CUS-16-06 | Given a customer who passed the assessment, when the result is saved, then exactly one certificate is issued for that customer (API-ASM-05 (US-CUS06-005)). | TC-CUS07-001-J01 | TC-CUS07-001-P01 | BE-01 |
| AC-US-CUS07-001-02 | AC-CUS-07-X-01 | Given the assessment is passed and all three stages are complete, when the result is saved, then the platform issues the certificate with a serial number and a signed code in the same transaction (HLD v3). | TC-CUS07-001-J02 | TC-CUS07-001-P02 | BE-01 |
| AC-US-CUS07-001-03 | AC-CUS-07-X-02 | Given the assessment is passed but a stage is not complete, when the result is saved, then no certificate is issued. | TC-CUS07-001-J03 | TC-CUS07-001-P03 | BE-01 |
| AC-US-CUS07-001-04 | AC-CUS-07-X-03 | Given the assessment is not passed, when the result is saved, then no certificate is issued. | TC-CUS07-001-J04 | TC-CUS07-001-P04 | BE-01 |
| AC-US-CUS07-001-05 | AC-CUS-07-X-04 | Given a customer who already has a certificate, when they pass another attempt, then no second certificate is issued and the first one stays unchanged. | TC-CUS07-001-J05 | TC-CUS07-001-P05 | BE-01 |
| AC-US-CUS07-001-06 | AC-CUS-07-X-05 | Given a signed code is created, when it is checked later with no change, then the check succeeds; given any character of the code or of the data it covers was changed, then the check fails. | TC-CUS07-001-J06 | TC-CUS07-001-P06 | BE-01 |
| AC-US-CUS07-001-07 | AC-CUS-07-X-06 | Given a new certificate, when it is created, then its serial number is unique across the platform and cannot be changed afterwards. | TC-CUS07-001-J07 | TC-CUS07-001-P07 | BE-01 |
| AC-US-CUS07-001-08 | AC-SEC-CUS-07-X-01 | Given two pass results for the same customer arrive at the same moment, when both are handled, then only one certificate is created. | TC-CUS07-001-S01 (security) | - | BE-01, BE-03, BE-06, BE-09, BE-12, BE-13 |
| AC-US-CUS07-001-09 | AC-SEC-CUS-07-X-02 | Given a certificate status, when a change that is not an allowed step is requested (for example issued back to not earned), then it is refused and the status stays. | TC-CUS07-001-S02 (security) | - | BE-11 |
| AC-US-CUS07-001-10 | AC-SEC-CUS-07-X-03 | Given the issue of a certificate fails after a step, when the failure happens, then the pass result and the certificate are either both saved or both not saved. | TC-CUS07-001-S03 (security) | - | BE-13, BE-14 |
| AC-US-CUS07-001-11 | AC-SEC-CUS-07-X-04 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-001-S04 (security) | - | BE-13 |
| AC-US-CUS07-001-12 | AC-SEC-CUS-07-X-05 | Given the signing key, when the repository, images and logs are scanned, then the key is not found; it is read only from the key service. | TC-CUS07-001-S05 (security) | - | BE-13 |

Contract check: none (internal story).

### US-CUS07-002 · Platform gives the customer's certificate or the not-yet-earned state

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS07-002-01 | AC-CUS-16-01 | Given a customer who has passed all three stages, when the certificate is read (API-CRT-01), then it holds the tenant's logo and the programme name (default Safety Ready certificate) from tenant settings. | TC-CUS07-002-J01 | TC-CUS07-002-P01 | BE-01, BE-03 |
| {blue}AC-US-CUS07-002-02{/blue} | AC-CUS-16-02 | {blue}Given the certificate is read, when the data is returned, then it holds the name given at registration, the date issued and the dealer.{/blue} | TC-CUS07-002-J02 | TC-CUS07-002-P02 | BE-01, BE-03 |
| AC-US-CUS07-002-03 | AC-CUS-16-03 | Given the certificate is read, when the data is returned, then it holds a unique serial number and the link that the QR code opens on the public check page. | TC-CUS07-002-J03 | TC-CUS07-002-P03 | BE-01, BE-03 |
| AC-US-CUS07-002-04 | AC-CUS-16-07 | Given a customer who has not completed all three stages or has not passed, when the certificate is read, then no certificate is returned and the not-yet-earned state is returned. | TC-CUS07-002-J04 | TC-CUS07-002-P04 | BE-01, BE-03 |
| AC-US-CUS07-002-05 | AC-CUS-19-01 | Given a customer who has not earned the certificate, when the certificate is read, then the not-yet-earned state is returned with what is missing. | TC-CUS07-002-J05 | TC-CUS07-002-P05 | BE-01, BE-03 |
| AC-US-CUS07-002-06 | AC-CUS-19-02 | Given the not-yet-earned state, when it is returned, then the three stages (Awareness, Education, Assessment) are listed, each with its real state from the customer's progress (API-PRG-02 (US-CUS02-004)). | TC-CUS07-002-J06 | TC-CUS07-002-P06 | BE-01, BE-03 |
| AC-US-CUS07-002-07 | AC-CUS-07-X-07 | Given the QR code on the certificate, when it is scanned, then it opens the public check page of the same tenant for that serial number. | TC-CUS07-002-J07 | TC-CUS07-002-P07 | BE-01, BE-03 |
| AC-US-CUS07-002-08 | AC-CUS-07-X-08 | Given the tenant changes the certificate name, wording, logo or design in settings, when a certificate is shown or made later, then the new values are used and an already issued serial number and signed code are unchanged. | TC-CUS07-002-J08 | TC-CUS07-002-P08 | BE-01, BE-03 |
| AC-US-CUS07-002-09 | AC-CUS-07-X-09 | Given a tenant has not set a certificate name, when a certificate is shown, then the name is Safety Ready certificate. | TC-CUS07-002-J09 | TC-CUS07-002-P09 | BE-01, BE-03 |
| AC-US-CUS07-002-10 | AC-SEC-CUS-16-01 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID), then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-002-S01 (security) | - | BE-07, BE-09 |
| AC-US-CUS07-002-11 | AC-SEC-CUS-16-02 | Given no valid session, when the certificate data (API-CRT-01) is requested, then the server refuses with the standard sign-in error and writes a security-log entry. | TC-CUS07-002-S02 (security) | - | BE-01, BE-08 |
| AC-US-CUS07-002-12 | AC-SEC-CUS-16-03 | Given the certificate response, when it is read, then it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | TC-CUS07-002-S03 (security) | - | BE-02 |
| AC-US-CUS07-002-13 | AC-SEC-CUS-19-01 | Given a customer who has not earned the certificate, when they call any certificate route with a guessed or made-up certificate ID, then no certificate is returned and none is created. | TC-CUS07-002-S04 (security) | - | BE-03 |
| AC-US-CUS07-002-14 | AC-SEC-CUS-19-02 | Given a customer sees the not-yet-earned state, when they change the progress or result values in the request, then the server ignores them and uses the stored progress and result. | TC-CUS07-002-S05 (security) | - | BE-04 |
| AC-US-CUS07-002-15 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-002-S06 (security) | - | BE-03, BE-09 |

Contract check: API-CRT-01 by TC-CUS07-002-C01 on card ST-CUS07-002-BE-01.

### US-CUS07-003 · Platform gives a signed, time-limited address of the certificate PDF

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS07-003-01 | AC-CUS-17-03 | Given the PDF is ready, when the customer asks for it (API-CRT-02), then a signed address of the landscape A4 PDF in the customer's language is returned. | TC-CUS07-003-J01 | TC-CUS07-003-P01 | BE-01, BE-04 |
| AC-US-CUS07-003-02 | AC-CUS-17-06 | Given the PDF is still being made by the background job, when the customer asks for it, then the answer says it is being prepared, the certificate stays valid and viewable, and the address is returned once the file is ready. | TC-CUS07-003-J02 | TC-CUS07-003-P02 | BE-01, BE-04 |
| AC-US-CUS07-003-03 | AC-CUS-17-07 | Given the PDF cannot be made or read, when the customer asks for it, then a clear error is returned and the certificate is unchanged. | TC-CUS07-003-J03 | TC-CUS07-003-P03 | BE-01, BE-04 |
| AC-US-CUS07-003-04 | AC-SEC-CUS-16-01 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate, then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-003-S01 (security) | - | none of its own |
| AC-US-CUS07-003-05 | AC-SEC-CUS-17-01 | Given a signed-in customer, when they request the PDF address (API-CRT-02) of a certificate that is not theirs, then no address is returned and the standard not-found error is shown. | TC-CUS07-003-S02 (security) | - | BE-01, BE-04 |
| AC-US-CUS07-003-06 | AC-SEC-CUS-17-02 | Given a PDF address was returned, when it is opened after 5 minutes, then it is refused; an address made for one customer does not open another customer's file. | TC-CUS07-003-S03 (security) | - | BE-04 |
| AC-US-CUS07-003-07 | AC-SEC-CUS-17-03 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-003-S04 (security) | - | BE-04, BE-05 |
| AC-US-CUS07-003-08 | AC-SEC-CUS-17-04 | Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | TC-CUS07-003-S05 (security) | - | none of its own |
| AC-US-CUS07-003-09 | AC-SEC-CUS-17-05 | Given a download, when it succeeds, then an audit entry with who, what and when is written. | TC-CUS07-003-S06 (security) | - | BE-04 |
| AC-US-CUS07-003-10 | AC-SEC-CUS-07-X-04 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-003-S07 (security) | - | none of its own |
| AC-US-CUS07-003-11 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-003-S08 (security) | - | BE-04 |

Contract check: API-CRT-02 by TC-CUS07-003-C02 on card ST-CUS07-003-BE-01.

### US-CUS07-004 · Platform gives the share text, picture and public check link

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS07-004-01 | AC-CUS-18-01 | Given a customer who earned the certificate, when the share data is read (API-CRT-03), then it returns the share text, the picture and the public check link. | TC-CUS07-004-J01 | TC-CUS07-004-P01 | BE-01, BE-03 |
| AC-US-CUS07-004-02 | AC-SEC-CUS-18-01 | Given a signed-in customer, when they call share (API-CRT-03) with another customer's certificate ID, then nothing is returned and the standard not-found error is shown. | TC-CUS07-004-S01 (security) | - | BE-03 |
| AC-US-CUS07-004-03 | AC-SEC-CUS-18-02 | Given the share text, picture and link, when they are read, then they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | TC-CUS07-004-S02 (security) | - | BE-03 |
| AC-US-CUS07-004-04 | AC-SEC-CUS-18-03 | Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | TC-CUS07-004-S03 (security) | - | BE-01 |
| AC-US-CUS07-004-05 | AC-SEC-CUS-18-04 | Given a customer sends share requests faster than 30 a minute, when the limit is passed, then further calls are refused with the standard too-many-requests error. | TC-CUS07-004-S04 (security) | - | BE-01 |
| AC-US-CUS07-004-06 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-004-S05 (security) | - | none of its own |

Contract check: API-CRT-03 by TC-CUS07-004-C03 on card ST-CUS07-004-BE-01.

### US-CUS07-011 · Background job makes the certificate PDF and the share image once

| Criterion | Epic criterion | Given / When / Then | Unit or security test | API test | Cards |
|---|---|---|---|---|---|
| AC-US-CUS07-011-01 | AC-CUS-17-04 | Given the downloaded PDF, when it is opened, then it shows the certificate name, wording, logo and design from tenant settings, the customer's name, the completion date, the dealer, the serial number and the QR code. | - | TC-CUS07-011-P01 | BE-01 |
| AC-US-CUS07-011-02 | AC-CUS-07-X-10 | Given a certificate is issued, when the background job runs, then the PDF and the share image are made once; a repeat of the same message makes nothing new; if the job fails, the certificate record stays valid and the screen shows Preparing. | - | TC-CUS07-011-P02 | BE-01 |
| AC-US-CUS07-011-03 | AC-SEC-CUS-17-03 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-011-S01 (security) | - | BE-01 |
| AC-US-CUS07-011-04 | AC-SEC-CUS-07-X-07 | Given the tenant's logo or wording, when it is put on the PDF, then markup in it is printed as text and nothing runs. | TC-CUS07-011-S02 (security) | - | BE-01, BE-03 |

Contract check: none (internal story).

## 3. Architecture

The design is in the LLD, not redrawn here: `docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md` (v0.1), slices 1, 2, 3, 4 and 11. The sub-task documents are `docs/modules/CUS/subtasks/EPIC-CUS-07/SUBTASKS-US-CUS07-001-v0.1.md`, `-002-`, `-003-`, `-004-` and `-011-`. The contracts are API-CRT-01, API-CRT-02 and API-CRT-03 of `docs/openapi`.

Pseudo-code copied into the source folders by this `/prd` run (`copy_pseudo.py --target source-code --only backend/`, once per story; copy log `source-code/docs/pseudo-copy-log.csv`; `check_pseudo.py` printed PASS for the 75 pseudo-code files of the LLD; `check_owasp.py --require` printed PASS, 34 table rows, 32 controls):

| Story | Files copied by `copy_pseudo.py` | Copied by hand | Not overwritten |
|---|---|---|---|
| US-CUS07-001 | 15 | none | `libs/certificates/src/module.ts` and `index.ts` (they exist; cards 16 and 17 extend them by hand) |
| US-CUS07-002 | 8 | none | `apps/customer-api/src/module.ts` (exists; card 10 extends it by hand) |
| US-CUS07-003 | 4 | none | none |
| US-CUS07-004 | 3 (the controller file, the share transformer, the share service) | none | none |
| US-CUS07-011 | 5 | none | none |
| Total | 35 files for 40 cards | none | 3 existing files, extended by cards 16, 17 and 10 |

One file serves three cards: `certificate.controller.ts` holds the routes `current` (API-CRT-01, card 002-BE-01), `pdf` (API-CRT-02, card 003-BE-01) and `share` (API-CRT-03, card 004-BE-01); the three tasks extend it in turn. The structure check (rule B5) needs `database.ts` and `index.ts` beside each `contract.ts` of the three repository folders; `/prd` added skeleton files of both (marked `@status skeleton`) so that the baseline passes, and the repository cards complete them.

Flow of the stories, in one line each: the issue service runs inside the quiz submit transaction of the assessment epic, takes a lock on the customer, checks the attempt result and the three stages through ports, makes the next serial number and the signed code (DocumentSigner), inserts the certificate once (a unique index and the lock make a second pass do nothing), adds the pending file records and writes the outbox message and the audit entry; the customer read gives the certificate with the tenant's design or the not-yet-earned state with the real state of the three stages, taken from stored data only; the PDF address call checks the owner, the file state and the checksum, and gives a signed address that lasts 5 minutes; the share call builds a text that holds the first name, last initial, serial, certificate name and check link only; the background job reads the render message, makes the PDF and the share image once (the text of the tenant is printed as text), stores them with a checksum and marks the file ready, or marks it failed after the retries.

Design of the code (as in S09 and S10): controllers are thin (route, guard, DTO, one service call); the services, repositories and policies are classes of `libs/certificates`; every outside system is a port with an in-memory stand-in: the PDF maker (`PdfRenderPort` and `StubPdfRender`), the file address (`FileAddressPort`), the result of the quiz attempt (`AttemptSummaryService`), the stage state (`StageCompletionReaderPort`), the tenant's settings (design reader) and the file store.

## 4. Out of scope

- Every other story of the release plan, in particular the public check route (US-CUS07-005), the WhatsApp message (US-CUS07-012) and the certificate screens (US-CUS07-006 to 010) of S28 and S29, the menu and idle-notice screens (US-CUS02-007 and 008, S12), and the stages, assessment and tenant-register epics whose classes the ports stand in for (EPIC-CUS-03, 06, TEN-03, CNT-01).
- The chat: a separate code base.
- Wiring: the Nest module that binds the customer controllers, the real database repositories (the SQL text is tested against a recording runner), the outbox hand-over, the permission names that a customer session carries (the names used by the routes are suggestions, see the DECISIONS-LOG), and the guard order.
- Real outside systems: no real database, no cache, no key service (the signer is called through the platform class with a test key service), no real PDF library, no real file store and no browser (Playwright). Semgrep is not run (decision L-38); hand checks are noted in each gate note.

## 5. Dependencies

| Dependency | Status | Handling |
|---|---|---|
| Foundation sub-tasks of EPIC-CUS-07 (story number 000) | none exist | none needed |
| Platform classes: SessionGuard, RouteGuard, IdempotencyInterceptor, StrictValidationPipe, RateLimitGuard, NoStoreInterceptor, ResponseMapper, TransactionHelper, BaseModel, TenantContext, TenantPolicyBuilder, StatusTransitionPolicy, DocumentSigner, PlainDataReader, FileStore, ChecksumGuard, AuditWriter, SecurityEventLogger, OutputEncoder, StandardErrorFilter | built (S01 to S05, S08) | reused as built |
| Customer classes of earlier sprints: the progress and stage state ports of S09 (`StageStatePort`, `CertificateStatePort`), the customer session of S06 and S07 | built | reused where a card calls them |
| Cards across the stories: CertificateDesignReader (002-BE-05) for CertificateConfig (001-BE-15); CertificateRepository, CertificateFileRepository and CheckLinkService for the view, download and share services; CertificateIdParamDto (003-BE-02) for the controller routes; PdfRenderPort (011-BE-04) for the module | same sprint | built first, see the order of TASKS.md; the three controller routes are built last, after their services |
| Quiz attempt result (`AttemptSummaryService`), stage completion (`StageCompletionReaderPort`), signed file address (`FileAddressPort`), the tenant's certificate settings | TBD-Future (EPIC-CUS-06, EPIC-CNT-01, EPIC-TEN-01 not built) | ports with in-memory stand-ins, as the cards say |
| Real database, cache, key service, PDF library, browser, Semgrep | no servers here | ports with in-memory fakes; hand checks |
| No new npm package | rule | none needed |

## 6. Tests carried forward

All 2435 backend tests of S01 to S10 (318 files), the 1 e2e test and the 726 front-end tests (66 files) must stay green (baseline of S11, Task 0); 125 of them are `S` tests (114 back end, 11 front end). Sources: `docs/releases/R5/sprints/S10/test-results/summary.md` (closing run `regression/2026-12-28_closing/`, `test-names.txt` and `test-names-frontend.txt` for the by-name comparison).

| Earlier sprint | Stories | Test files | Tests | Where they run |
|---|---|---|---|---|
| S01 to S07 (R1 to R4) | the platform security classes, the staff and tenant stories, US-CUS01-001 to 006 and 011 | 281 | 2150 (94 `S`) | `source-code/backend`, `npm test` |
| S09, S10 (R5), back end | US-CUS02-001 to 006 | 37 | 285 (20 `S`) | `source-code/backend`, `npm test` |
| S04, S08, S10, front end | US-PLT01-003 (front end part), US-CUS01-007 to 010, US-CUS02-009 to 011 | 66 | 726 (11 `S`) | `source-code/frontend`, `npm run test:unit` |
| All | **Total** plus the e2e test (`npm run test:e2e`, 1 test) | **318 + 66** | **2435 + 726** (+1 e2e) | |

The release plan's "363 test cases carried forward" counts story-level test case ids; the figure that must stay green is the real test count above, compared by name against the baseline run. After S11 the back end shows 2435 plus the new back-end tests; the front end stays at 726. Note from S09 and S10: a rare intermittent failure of whole-tree-scan specs (the settings example file, the ESLint-based specs) was seen under full-suite load; the vitest time limit is now 20 s. The full back-end suite is run twice at the close, and the log of any failure is kept.

## 7. Test results folders

`docs/releases/R6/sprints/S11/test-results/` with `jest/` (the Vitest results of the back end: a red and a green run for each task), `security/` (the gate note of every task and the run of the 26 `S` tests) and `regression/` (baseline and closing). There is no screen, so there is no `e2e/` or `ux/` folder. S11 does not close R6 (S12 does), so there is no release gate in S11; the release table of `docs/releases/R6/RELEASE.md` is filled by S12.

## 8. Tasks

See `TASKS.md` in this folder: 42 tasks (Task 0 baseline, 40 card tasks, closing regression and close).
