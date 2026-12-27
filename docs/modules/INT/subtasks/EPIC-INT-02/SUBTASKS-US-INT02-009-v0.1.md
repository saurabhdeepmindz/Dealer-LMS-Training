# Sub-tasks · US-INT02-009 Import job adds or updates customers row by row and never touches progress (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-009 Import job adds or updates customers row by row and never touches progress (Later phase) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Integration (back-end classes) |
| Story size | High |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 16 |
| Acceptance criteria | 19 (7 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-009-01 | AC-INT02-X-26 | Given a valid row of a new Customer ID, when the import runs, then a customer is added for tenant A with the name, phone, vehicle model and dealer of the row, with no progress, and the row counts as 'added'. | - | TC-INT02-009-P01 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-02 | AC-INT02-X-27 | Given a valid row of a Customer ID that already exists for tenant A, when the import runs, then the name, phone, vehicle model and dealer are updated, the row counts as 'updated', and the customer's progress, results, certificates and consent are not changed. | - | TC-INT02-009-P02 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-03 | AC-INT02-X-28 | Given a customer who has already finished stages or earned a certificate, when a file row for that customer is imported (even with different values), then the stages, scores, attempts, certificate and language of the customer are exactly as before the import. | - | TC-INT02-009-P03 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-04 | AC-INT02-X-29 | Given a row with a phone number that is not a valid Indian mobile number, a missing Customer ID, a missing name, or a value that is too long, when the import runs, then only that row is refused with the row number, the field and the reason, and the other rows are handled. | - | TC-INT02-009-P04 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-05 | AC-INT02-X-30 | Given a row that names a dealer which does not exist or is not active for tenant A, when the import runs, then the row is refused with the reason 'dealer not found' and no dealer is created from the file. | - | TC-INT02-009-P05 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-06 | AC-INT02-X-31 | Given a row that names a vehicle model which is not in the tenant's model list, when the import runs, then the row is refused with the reason 'model not found' and no model is created from the file (to confirm, P-9). | - | TC-INT02-009-P06 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-07 | AC-INT02-X-32 | Given two rows with the same Customer ID in one file, when the import runs, then the first valid row is used and the second is refused as a duplicate, and the report names both row numbers. | - | TC-INT02-009-P07 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-08 | AC-INT02-X-33 | Given a row whose phone number already belongs to a different customer of the tenant, when the import runs, then the row is refused with the reason 'phone number already used' and neither customer is changed (rule to confirm, P-8). | - | TC-INT02-009-P08 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-09 | AC-INT02-X-42 | Given an import fails half way (for example the database refuses a step), when the failure happens, then every write of that import is undone, the history shows the import as failed with a safe reason and the file can be sent again. | - | TC-INT02-009-P09 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-10 | AC-INT02-X-43 | Given the same file is sent a second time, when the import runs, then no duplicate customers are made, rows already loaded count as 'updated' with no change, and progress is not changed (to confirm, P-6). | - | TC-INT02-009-P10 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-11 | AC-INT02-X-48 | Given a customer who registered themselves earlier, when a file later carries the same Customer ID or phone number, then the registered customer and the file row are matched by the rule agreed in P-8 and the customer's progress is kept. | - | TC-INT02-009-P11 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-12 | AC-INT02-X-49 | Given a customer added by the file who has not yet signed in, when the customer registers or asks for a one-time code for the same phone number, then they are handled as the existing customer and get no second record (the rule for this is open: P-8). | - | TC-INT02-009-P12 | ST-INT02-009-BE-01 |
| AC-US-INT02-009-13 | AC-SEC-INT02-X-09 | Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | TC-INT02-009-S01 (security) | - | ST-INT02-009-BE-13 |
| AC-US-INT02-009-14 | AC-SEC-INT02-X-11 | Given hostile strings (quotes, comments, statement separators) in a setting, a file cell or a search, when they are sent, then they are treated as plain text and no query is changed. | TC-INT02-009-S02 (security) | - | ST-INT02-009-BE-04 |
| AC-US-INT02-009-15 | AC-SEC-INT02-X-12 | Given a customer file cell that starts with =, +, -, @ or holds markup or script, when it is read, shown in the result or put in a later export, then it is stored and shown as plain text and nothing runs. | TC-INT02-009-S03 (security) | - | ST-INT02-009-BE-03 |
| AC-US-INT02-009-16 | AC-SEC-INT02-X-14 | Given a value with line-break characters in a connector setting or a file cell that is written to a log line or a header, when it is used, then the line breaks are removed or encoded and no extra log entry appears. | TC-INT02-009-S04 (security) | - | ST-INT02-009-BE-03 |
| AC-US-INT02-009-17 | AC-SEC-INT02-X-19 | Given an import has several writes, when a step fails, then every earlier write of that import is undone and the caller gets the standard error; the connector settings save and its secret write are also one action, and if the secret cannot be stored the setting is not saved. | TC-INT02-009-S05 (security) | - | ST-INT02-009-BE-06 |
| AC-US-INT02-009-18 | AC-SEC-INT02-X-25 | Given a stored customer file, when it is read for import, then its checksum is checked and a changed file is refused. | TC-INT02-009-S06 (security) | - | ST-INT02-009-BE-02 |
| AC-US-INT02-009-19 | AC-SEC-INT02-X-26 | Given a connector change, a secret change, a Test, an import start, an import end or a refused call, when it happens, then an audit entry is written with who, what, tenant, when and result, and it contains no secret and no customer value. | TC-INT02-009-S07 (security) | - | ST-INT02-009-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-INT02-009-BE-02 |
| PlainDataReader | ST-PLT01-002-BE-04 | ST-INT02-009-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-009-BE-15 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT02-009-BE-16 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-INT02-009-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerFileStore | ST-INT02-008-BE-06 | ST-INT02-009-BE-02 |
| CustomerImportStatePolicy | ST-INT02-008-BE-07 | ST-INT02-009-BE-01 |
| CustomerImportService | ST-INT02-008-BE-08 | ST-INT02-009-BE-01 |

## 4. Work order (test first)

Start with card ST-INT02-009-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-009-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-009-BE-16 | supporting unit test | CreateRefusedRowMigration: up, down |
| 2 | ST-INT02-009-BE-14 | supporting unit test | RefusedRow: (model) |
| 3 | ST-INT02-009-BE-07 | supporting unit test | CustomerDirectoryPort: findByCustomerId, findByPhone, addContact, updateContact |
| 4 | ST-INT02-009-BE-09 | supporting unit test | ReferenceLookupPort: dealerExists, modelExists |
| 5 | ST-INT02-009-BE-08 | supporting unit test | InMemoryCustomerDirectory: findByCustomerId, findByPhone, addContact, updateContact, seed |
| 6 | ST-INT02-009-BE-10 | supporting unit test | InMemoryReferenceLookup: dealerExists, modelExists, seed |
| 7 | ST-INT02-009-BE-03 | TC-INT02-009-S03, TC-INT02-009-S04 | CellTextPolicy: asText, stripLineBreaks |
| 8 | ST-INT02-009-BE-15 | supporting unit test | RefusedRowRepository: addMany, pageForImport |
| 9 | ST-INT02-009-BE-01 | TC-INT02-009-E01, TC-INT02-009-P01, TC-INT02-009-E02, TC-INT02-009-P02, TC-INT02-009-E03, TC-INT02-009-P03, TC-INT02-009-E04, TC-INT02-009-P04, TC-INT02-009-E05, TC-INT02-009-P05, TC-INT02-009-E06, TC-INT02-009-P06, TC-INT02-009-E07, TC-INT02-009-P07, TC-INT02-009-E08, TC-INT02-009-P08, TC-INT02-009-E09, TC-INT02-009-P09, TC-INT02-009-E10, TC-INT02-009-P10, TC-INT02-009-E11, TC-INT02-009-P11, TC-INT02-009-E12, TC-INT02-009-P12, TC-INT02-009-S07 | CustomerImportProcessor: handle |
| 10 | ST-INT02-009-BE-02 | TC-INT02-009-S06 | CustomerFileReader: read, verifyChecksum |
| 11 | ST-INT02-009-BE-04 | TC-INT02-009-S02 | CustomerRowValidator: validate |
| 12 | ST-INT02-009-BE-05 | supporting unit test | CustomerMatchService: matchRow |
| 13 | ST-INT02-009-BE-06 | TC-INT02-009-S05 | CustomerImportApplier: apply, undoAll |
| 14 | ST-INT02-009-BE-11 | supporting unit test | CustomerDirectoryAdapter: findByCustomerId, findByPhone, addContact, updateContact |
| 15 | ST-INT02-009-BE-12 | supporting unit test | ReferenceLookupAdapter: dealerExists, modelExists |
| 16 | ST-INT02-009-BE-13 | TC-INT02-009-S01 | RefusedRowMasker: mask |

## 5. The sub-tasks

### ST-INT02-009-BE-01 CustomerImportProcessor

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/background-worker/src/processors/customer-import.processor.ts` (PlainDataReader, MaskedLogger). Test file: `apps/background-worker/src/processors/customer-import.processor.spec.ts`. |
| Classes and methods | CustomerImportProcessor: handle |
| What to do | `handle`:<br>1. Registered with JobConsumer (LLD-EPIC-PLT-02) for the message type customer.import; the consumer claims the key so a message handled twice has one effect. PlainDataReader.parse the message.<br>2. CustomerFileReader.read (checksum first; a changed file fails the import).<br>3. For each row: CellTextPolicy.asText, CustomerRowValidator.validate, CustomerMatchService.matchRow; collect counts and refused rows.<br>4. CustomerImportApplier.apply once, with all good rows.<br>5. Save counts, state and the audit entry (import end).<br>6. On any failure: every write is undone and the import is marked failed (CustomerImportStatePolicy).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | CustomerFileReader.read (ST-INT02-009-BE-02); CellTextPolicy.asText (ST-INT02-009-BE-03); CustomerRowValidator.validate (ST-INT02-009-BE-04); CustomerMatchService.matchRow (ST-INT02-009-BE-05); CustomerImportApplier.apply (ST-INT02-009-BE-06); CustomerImportService.markFinished (ST-INT02-008-BE-08); PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); CustomerImportStatePolicy (ST-INT02-008-BE-07) |
| Test first | Cases TC-INT02-009-E01, TC-INT02-009-E02, TC-INT02-009-E03, TC-INT02-009-E04, TC-INT02-009-E05, TC-INT02-009-E06, TC-INT02-009-E07, TC-INT02-009-E08, TC-INT02-009-E09, TC-INT02-009-E10, TC-INT02-009-E11, TC-INT02-009-E12, TC-INT02-009-P01, TC-INT02-009-P02, TC-INT02-009-P03, TC-INT02-009-P04, TC-INT02-009-P05, TC-INT02-009-P06, TC-INT02-009-P07, TC-INT02-009-P08, TC-INT02-009-P09, TC-INT02-009-P10, TC-INT02-009-P11, TC-INT02-009-P12, TC-INT02-009-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/processors/customer-import.processor.ts` |
| OWASP | A09 · AC-SEC-INT02-X-26 · Audit entry for a connector or secret change, Test, import start or end, refused call; no secret, no customer data |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-E01, TC-INT02-009-E02, TC-INT02-009-E03, TC-INT02-009-E04, TC-INT02-009-E05, TC-INT02-009-E06, TC-INT02-009-E07, TC-INT02-009-E08, TC-INT02-009-E09, TC-INT02-009-E10, TC-INT02-009-E11, TC-INT02-009-E12, TC-INT02-009-P01, TC-INT02-009-P02, TC-INT02-009-P03, TC-INT02-009-P04, TC-INT02-009-P05, TC-INT02-009-P06, TC-INT02-009-P07, TC-INT02-009-P08, TC-INT02-009-P09, TC-INT02-009-P10, TC-INT02-009-P11, TC-INT02-009-P12, TC-INT02-009-S07). The security test TC-INT02-009-S07 of AC-SEC-INT02-X-26 passes, and `@owasp A09 AC-SEC-INT02-X-26` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-02 CustomerFileReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/customer-file-reader.service.ts` (ChecksumGuard, FileStore). Test file: `libs/integrations/src/services/customer-file-reader.service.spec.ts`. |
| Classes and methods | CustomerFileReader: read, verifyChecksum |
| What to do | **Call ChecksumGuard.verify** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05) for control A08; do not rebuild it.<br>`read`:<br>1. Open the stored file by reference through CustomerFileStore.get after the checksum check.<br>2. Yield rows as plain text with their row numbers; stop at the row limit.<br>`verifyChecksum`:<br>1. ChecksumGuard.compute over the stored bytes.<br>2. Compare with the checksum kept at upload; refuse a changed file. |
| Depends on | ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); CustomerFileStore.get (ST-INT02-008-BE-06) |
| Test first | Cases TC-INT02-009-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-file-reader.service.ts` |
| OWASP | A08 · AC-SEC-INT02-X-25 · Checksum of the stored file checked before import; a changed file is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-S06). The security test TC-INT02-009-S06 of AC-SEC-INT02-X-25 passes, and `@owasp A08 AC-SEC-INT02-X-25` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-03 CellTextPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/cell-text.policy.ts` (SafeHeaderValue). Test file: `libs/integrations/src/policies/cell-text.policy.spec.ts`. |
| Classes and methods | CellTextPolicy: asText, stripLineBreaks |
| What to do | **Call SafeHeaderValue.clean** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03) for control A03; do not rebuild it.<br>**New control A03, built here:** A cell that starts with = + - @ or holds markup is stored and shown as text; nothing runs.<br>`asText`: Treat every cell as text: keep a leading = + - or @ as a character (no formula is made), keep markup and script as text; the value is stored and shown as text and escaped again in any later export.<br>`stripLineBreaks`: Remove carriage returns and line feeds from a cell and trim it, before the value is used in a log line or a refused-row record. |
| Depends on | OutputEncoder (front end (owner epic or framework; use the stand-in port until it exists); when a screen shows it) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-INT02-009-S03, TC-INT02-009-S04. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/cell-text.policy.ts` |
| OWASP | A03 · AC-SEC-INT02-X-12; AC-SEC-INT02-X-14 · A cell that starts with = + - @ or holds markup is stored and shown as text; nothing runs; Line breaks removed or encoded before a value reaches a log line or header |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-S03, TC-INT02-009-S04). The security test TC-INT02-009-S03 of AC-SEC-INT02-X-12 passes, and `@owasp A03 AC-SEC-INT02-X-12` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-009-S04 of AC-SEC-INT02-X-14 passes, and `@owasp A03 AC-SEC-INT02-X-14` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-04 CustomerRowValidator

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/customer-row-validator.service.ts` (SearchTerm). Test file: `libs/integrations/src/services/customer-row-validator.service.spec.ts`. |
| Classes and methods | CustomerRowValidator: validate |
| What to do | **Call SemgrepInputRules.noBuiltQuery** (LLD-EPIC-PLT-01, ST-PLT01-002-IN-01) for control A03; do not rebuild it.<br>`validate`:<br>1. Phone number valid Indian mobile; Customer ID and name present and within length.<br>2. Dealer and vehicle model exist and are active for the tenant (ReferenceLookupPort); never created from the file.<br>3. Values are never joined into a query text: lookups use the repository parameters only; hostile strings stay plain text.<br>4. Return the row or a refusal with row number, field and reason. |
| Depends on | ReferenceLookupPort.dealerExists (ST-INT02-009-BE-09) |
| Test first | Cases TC-INT02-009-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-row-validator.service.ts` |
| OWASP | A03 · AC-SEC-INT02-X-11 · Hostile strings in a setting, cell or search stay plain text; no query is changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-S02). The security test TC-INT02-009-S02 of AC-SEC-INT02-X-11 passes, and `@owasp A03 AC-SEC-INT02-X-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-05 CustomerMatchService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/customer-match.service.ts` (-). Test file: `libs/integrations/src/services/customer-match.service.spec.ts`. |
| Classes and methods | CustomerMatchService: matchRow |
| What to do | `matchRow`:<br>1. Match by the tenant's Customer ID.<br>2. When none, match by phone number and attach the Customer ID (customer registered by phone only).<br>3. Refuse a row that would join two different customers. |
| Depends on | CustomerDirectoryPort.findByCustomerId (ST-INT02-009-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-match.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-06 CustomerImportApplier

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/services/customer-import-applier.service.ts` (TransactionHelper, AuditWriter). Test file: `libs/integrations/src/services/customer-import-applier.service.spec.ts`. |
| Classes and methods | CustomerImportApplier: apply, undoAll |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>`apply`:<br>1. TransactionHelper.run: add the new customers and update name, phone, vehicle model and dealer of the known ones through CustomerDirectoryPort (it cannot touch progress, results, certificate, consent or language).<br>2. If any write fails the transaction is rolled back; nothing of this import remains.<br>3. RefusedRowRepository.addMany (names and phones masked by RefusedRowMasker).<br>4. Return the counts added, updated, refused.<br>`undoAll`:<br>1. Roll back the unit of work started by apply (TransactionHelper): added and updated customers of this import are undone.<br>2. Mark the import failed with a safe reason; a repeat of the file can run again. |
| Depends on | TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CustomerDirectoryPort.addContact (ST-INT02-009-BE-07); RefusedRowMasker.mask (ST-INT02-009-BE-13); RefusedRowRepository.addMany (ST-INT02-009-BE-15) |
| Test first | Cases TC-INT02-009-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-import-applier.service.ts` |
| OWASP | A04 · AC-SEC-INT02-X-19 · All writes of an import (and the settings save with its secret write) are one action; a failure undoes all |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-INT02-009. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-S05). The security test TC-INT02-009-S05 of AC-SEC-INT02-X-19 passes, and `@owasp A04 AC-SEC-INT02-X-19` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-07 CustomerDirectoryPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/ports/customer-directory.port.ts` (-). Test file: `libs/integrations/src/ports/customer-directory.port.spec.ts`. |
| Classes and methods | CustomerDirectoryPort: findByCustomerId, findByPhone, addContact, updateContact |
| What to do | Input: tenantId and the tenant's Customer ID. Answer: the customer's id and the five file fields, or nothing.<br>`findByCustomerId`: Input: tenantId and a phone number. Answer: the customer's id and whether it already has a Customer ID, or nothing.<br>`findByPhone`: Input: tenantId and the validated fields. Answer: the new customer's id. Creates the customer with no progress, no consent and no language.<br>`addContact`: Input: customer id and the changed fields. Changes name, phone, vehicle model and dealer only; never touches stages, scores, attempts, certificate, consent or language. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/customer-directory.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-08 InMemoryCustomerDirectory

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/integrations/src/ports/customer-directory.fakes.ts` (-). Test file: `libs/integrations/src/ports/customer-directory.fakes.spec.ts`. |
| Classes and methods | InMemoryCustomerDirectory: findByCustomerId, findByPhone, addContact, updateContact, seed |
| What to do | `findByCustomerId`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`findByPhone`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`addContact`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`updateContact`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/customer-directory.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-09 ReferenceLookupPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/ports/reference-lookup.port.ts` (-). Test file: `libs/integrations/src/ports/reference-lookup.port.spec.ts`. |
| Classes and methods | ReferenceLookupPort: dealerExists, modelExists |
| What to do | Input: tenantId and a dealer name or code. Answer: true when the dealer exists and is active for the tenant.<br>`dealerExists`: Input: tenantId and a model name. Answer: true when the model is in the tenant's list. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/reference-lookup.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-10 InMemoryReferenceLookup

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/ports/reference-lookup.fakes.ts` (-). Test file: `libs/integrations/src/ports/reference-lookup.fakes.spec.ts`. |
| Classes and methods | InMemoryReferenceLookup: dealerExists, modelExists, seed |
| What to do | `dealerExists`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`modelExists`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/ports/reference-lookup.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-11 CustomerDirectoryAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/services/customer-directory.adapter.ts` (-). Test file: `apps/background-worker/src/services/customer-directory.adapter.spec.ts`. |
| Classes and methods | CustomerDirectoryAdapter: findByCustomerId, findByPhone, addContact, updateContact |
| What to do | `findByCustomerId`: Read the customer of the tenant by Customer ID through the identity repository with the tenant filter; return the id and the five fields only.<br>`findByPhone`: Hash the phone number as the identity library does and read the customer by that hash; return the id and whether a Customer ID is set.<br>`addContact`: Create the customer through the identity library's own insert (so its rules apply); return the id.<br>`updateContact`: Update only name, phone, vehicle model and dealer through the identity library; the update list is fixed in this method, so a progress field cannot be passed. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/services/customer-directory.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-12 ReferenceLookupAdapter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/background-worker/src/services/reference-lookup.adapter.ts` (-). Test file: `apps/background-worker/src/services/reference-lookup.adapter.spec.ts`. |
| Classes and methods | ReferenceLookupAdapter: dealerExists, modelExists |
| What to do | `dealerExists`: Read the dealer by name or code for the tenant through the dealer repository; true only when found and active.<br>`modelExists`: Read the model by name for the tenant through the model repository; true only when found. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/background-worker/src/services/reference-lookup.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-13 RefusedRowMasker

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/refused-row-masker.service.ts` (LogMasker, SensitiveFieldList). Test file: `libs/integrations/src/services/refused-row-masker.service.spec.ts`. |
| Classes and methods | RefusedRowMasker: mask |
| What to do | **Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A09; do not rebuild it.<br>`mask`:<br>1. Build the stored form of a refused row: row number, Customer ID, field and reason as they are.<br>2. Mask the name (first letter and stars) and the phone number (last 4 digits only) before the row is written; the full values are never stored. |
| Depends on | none (can start at once) |
| Test first | Cases TC-INT02-009-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/refused-row-masker.service.ts` |
| OWASP | A09 · AC-SEC-INT02-X-09 · No full phone number, name or secret in the logs of an import or connector call |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-009-S01). The security test TC-INT02-009-S01 of AC-SEC-INT02-X-09 passes, and `@owasp A09 AC-SEC-INT02-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-14 RefusedRow

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/refused-row.model.ts` (BaseModel). Test file: `libs/integrations/src/models/refused-row.model.spec.ts`. |
| Classes and methods | RefusedRow: (model) |
| What to do | 1. Table refused_row: id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked<br>2. Rule: Written masked; read page by page |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/refused-row.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-15 RefusedRowRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/repositories/refused-row/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/refused-row/contract.spec.ts`. |
| Classes and methods | RefusedRowRepository: addMany, pageForImport |
| What to do | `addMany`:<br>1. Insert the rows of table refused_row in one statement; tenant_id comes from TenantContext, never from the caller; return the stored rows.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked<br>`pageForImport`:<br>1. List rows of table refused_row for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); RefusedRow (ST-INT02-009-BE-14) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/repositories/refused-row/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-009-BE-16 CreateRefusedRowMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_refused_row.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateRefusedRowMigration: up, down |
| What to do | `up`:<br>1. Create table refused_row with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of refused_row: id, tenant_id, import_id, row_number, customer_id, field, reason, name_masked, phone_masked<br>`down`: Drop refused_row in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT02-009. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_refused_row.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-009-BE-01 | AC-US-INT02-009-01, AC-US-INT02-009-02, AC-US-INT02-009-03, AC-US-INT02-009-04, AC-US-INT02-009-05, AC-US-INT02-009-06, AC-US-INT02-009-07, AC-US-INT02-009-08, AC-US-INT02-009-09, AC-US-INT02-009-10, AC-US-INT02-009-11, AC-US-INT02-009-12, AC-US-INT02-009-19 | TC-INT02-009-E01, TC-INT02-009-P01, TC-INT02-009-E02, TC-INT02-009-P02, TC-INT02-009-E03, TC-INT02-009-P03, TC-INT02-009-E04, TC-INT02-009-P04, TC-INT02-009-E05, TC-INT02-009-P05, TC-INT02-009-E06, TC-INT02-009-P06, TC-INT02-009-E07, TC-INT02-009-P07, TC-INT02-009-E08, TC-INT02-009-P08, TC-INT02-009-E09, TC-INT02-009-P09, TC-INT02-009-E10, TC-INT02-009-P10, TC-INT02-009-E11, TC-INT02-009-P11, TC-INT02-009-E12, TC-INT02-009-P12, TC-INT02-009-S07 | `apps/background-worker/src/processors/customer-import.processor.ts` | section 6, slice 9 |
| ST-INT02-009-BE-02 | AC-US-INT02-009-18 | TC-INT02-009-S06 | `libs/integrations/src/services/customer-file-reader.service.ts` | section 6, slice 9 |
| ST-INT02-009-BE-03 | AC-US-INT02-009-15, AC-US-INT02-009-16 | TC-INT02-009-S03, TC-INT02-009-S04 | `libs/integrations/src/policies/cell-text.policy.ts` | section 6, slice 9 |
| ST-INT02-009-BE-04 | AC-US-INT02-009-14 | TC-INT02-009-S02 | `libs/integrations/src/services/customer-row-validator.service.ts` | section 6, slice 9 |
| ST-INT02-009-BE-05 | - | - | `libs/integrations/src/services/customer-match.service.ts` | section 6, slice 9 |
| ST-INT02-009-BE-06 | AC-US-INT02-009-17 | TC-INT02-009-S05 | `libs/integrations/src/services/customer-import-applier.service.ts` | section 6, slice 9 |
| ST-INT02-009-BE-07 | - | - | `libs/integrations/src/ports/customer-directory.port.ts` | section 6, slice 9 |
| ST-INT02-009-BE-08 | - | - | `libs/integrations/src/ports/customer-directory.fakes.ts` | section 6, slice 9 |
| ST-INT02-009-BE-09 | - | - | `libs/integrations/src/ports/reference-lookup.port.ts` | section 6, slice 9 |
| ST-INT02-009-BE-10 | - | - | `libs/integrations/src/ports/reference-lookup.fakes.ts` | section 6, slice 9 |
| ST-INT02-009-BE-11 | - | - | `apps/background-worker/src/services/customer-directory.adapter.ts` | section 6, slice 9 |
| ST-INT02-009-BE-12 | - | - | `apps/background-worker/src/services/reference-lookup.adapter.ts` | section 6, slice 9 |
| ST-INT02-009-BE-13 | AC-US-INT02-009-13 | TC-INT02-009-S01 | `libs/integrations/src/services/refused-row-masker.service.ts` | section 6, slice 9 |
| ST-INT02-009-BE-14 | - | - | `libs/integrations/src/models/refused-row.model.ts` | section 6, slice 9 |
| ST-INT02-009-BE-15 | - | - | `libs/integrations/src/repositories/refused-row/contract.ts` | section 6, slice 9 |
| ST-INT02-009-BE-16 | - | - | `migrations/YYYYMMDDHHmm_create_refused_row.ts` | section 6, slice 9 |

## 7. Rules for the developer

- Start from the copied pseudo-code of the card (the path is on the card). `/prd` copies it into the source folder, one story at a time; this document never copies it.
- Write the card's tests first, from the test pack. Run them and see them fail; then write the code.
- Keep each class within 250 lines and each method within 30 lines. Split before you pass the limit and add the new class to the LLD first.
- When the code differs from the LLD, update the LLD and its pseudo-code in the same piece of work and raise the version; the old version goes to `archive/`.
- Status values in the class block: `pseudo` then `elaborated` then `built`. A control class is not `built` until its security test passes.
- No secret, name, mobile number or code in a log line, error body or test output. Use the platform masking.
- Call the platform classes named on the cards. Do not write a second copy of a guard, pipe, filter, interceptor, session class or audit writer.
- Dates and times: use the shared day helper, never the machine clock directly; test at 23:00 local time.

## 8. Open points

{blue}Each point has a suggested answer; none is confirmed.{/blue}

| # | Point | Suggested answer | Decision made |
|---|---|---|---|
| TBD-INT02-C07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
