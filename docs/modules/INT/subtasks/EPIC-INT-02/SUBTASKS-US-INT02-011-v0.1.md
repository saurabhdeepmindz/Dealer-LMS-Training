# Sub-tasks · US-INT02-011 Tenant Administrator reads the import result and the history (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-011 Tenant Administrator reads the import result and the history (Later phase) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 6 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C08, TBD-INT02-C09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-011-01 | AC-INT02-X-39 | Given an import has finished, when the Tenant Administrator reads its result, then they see the number of rows added, updated and refused and, for each refused row, the row number, the Customer ID, the field and the reason. | TC-INT02-011-J01 | TC-INT02-011-P01 | ST-INT02-011-BE-01, ST-INT02-011-BE-05 |
| AC-US-INT02-011-02 | AC-INT02-X-40 | Given the import report is read by someone who may see customer details, when the refused rows are listed, then the name and phone number follow the masking rule of the platform and are masked for staff roles that may not see them in full (T-D10). | TC-INT02-011-J02 | TC-INT02-011-P02 | ST-INT02-011-BE-01, ST-INT02-011-BE-05 |
| AC-US-INT02-011-03 | AC-INT02-X-41 | Given several imports have run, when the Tenant Administrator reads History, then each earlier import is listed with date and time, the layout, the file name, who sent it (or 'scheduled'), the counts added, updated and refused, and its state (running, finished, failed), newest first, one page at a time. | TC-INT02-011-J03 | TC-INT02-011-P03 | ST-INT02-011-BE-01, ST-INT02-011-BE-05 |
| AC-US-INT02-011-04 | AC-SEC-INT02-X-03 | Given an import that is still running or has finished, when someone other than a Tenant Administrator of that tenant tries to cancel, repeat or read it, then it is refused and logged. | TC-INT02-011-S01 (security) | - | ST-INT02-011-BE-01 |
| {blue}AC-US-INT02-011-05{/blue} | AC-SEC-INT02-X-08 | {blue}Given the customer file holds personal data (name and phone number), when the file is stored and when the report or history is produced, then the stored file is encrypted at rest, is kept only for 30 days after the import (to confirm, P-10), and phone numbers and names are masked in logs and in lists for staff who may not see them in full.{/blue} | TC-INT02-011-S02 (security) | - | ST-INT02-011-BE-01 |
| AC-US-INT02-011-06 | AC-SEC-INT02-X-09 | Given a log of an import or a connector call, when the logs of a test run are scanned, then no phone number, customer name or secret is found in them in full. | TC-INT02-011-S03 (security) | - | ST-INT02-011-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C08 | TC-INT02-011-C08 | ST-INT02-011-BE-01 |
| TBD-INT02-C09 | TC-INT02-011-C09 | ST-INT02-011-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| HolderPolicy | ST-PLT01-001-BE-05 | ST-INT02-011-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-INT02-011-BE-05 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-INT02-011-BE-01 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-INT02-011-BE-04, ST-INT02-011-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerImportRepository | ST-INT02-008-BE-10 | ST-INT02-011-BE-05 |
| RefusedRowRepository | ST-INT02-009-BE-15 | ST-INT02-011-BE-05 |

## 4. Work order (test first)

Start with card ST-INT02-011-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-011-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-011-BE-04 | supporting unit test | ImportHistoryFields: names |
| 2 | ST-INT02-011-BE-05 | TC-INT02-011-J01, TC-INT02-011-J02, TC-INT02-011-J03 | CustomerImportReport: forImport, history |
| 3 | ST-INT02-011-BE-02 | supporting unit test | ImportHistoryQueryDto: schema |
| 4 | ST-INT02-011-BE-03 | supporting unit test | CustomerImportTransformer: toResult, toHistoryItem |
| 5 | ST-INT02-011-BE-01 | TC-INT02-011-P01, TC-INT02-011-P02, TC-INT02-011-P03, TC-INT02-011-S01, TC-INT02-011-S02, TC-INT02-011-S03, TC-INT02-011-C08, TC-INT02-011-C09 | CustomerImportReportController: readOne, history |

## 5. The sub-tasks

### ST-INT02-011-BE-01 CustomerImportReportController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `apps/admin-api/src/controllers/integrations/customer-import-report.controller.ts` (RouteGuard, RequirePermission, HolderPolicy, SortFilterWhitelist). Test file: `apps/admin-api/src/controllers/integrations/customer-import-report.controller.spec.ts`. |
| Classes and methods | CustomerImportReportController: readOne, history |
| What to do | **Call HolderPolicy.assertHolder** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05) for control A01; do not rebuild it.<br>`readOne`:<br>1. Refuse when the caller is not a Tenant Administrator of the tenant (RouteGuard); an import of another tenant is the same answer as a missing one.<br>2. There is no operation to cancel or repeat an import in this epic, so none can be called; any such route would need the same permission and HolderPolicy.assertHolder.<br>3. CustomerImportReport.forImport.<br>4. Shape through the transformer.<br>`history`:<br>1. Route needs integrations.import.read; only the Tenant Administrator passes.<br>2. Validate the query with ImportHistoryQueryDto; call CustomerImportReport.history; return one page through CustomerImportTransformer.toHistoryItem.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); HolderPolicy.assertHolder (LLD-EPIC-PLT-01, ST-PLT01-001-BE-05); CustomerImportReport.forImport (ST-INT02-011-BE-05); ImportHistoryQueryDto (ST-INT02-011-BE-02); CustomerImportTransformer.toHistoryItem (ST-INT02-011-BE-03) |
| Test first | Cases TC-INT02-011-C08, TC-INT02-011-C09, TC-INT02-011-P01, TC-INT02-011-P02, TC-INT02-011-P03, TC-INT02-011-S01, TC-INT02-011-S02, TC-INT02-011-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/customer-import-report.controller.ts` |
| OWASP | A01, A02, A09 · AC-SEC-INT02-X-03; AC-SEC-INT02-X-08; AC-SEC-INT02-X-09 · An import is read, cancelled or repeated only by a Tenant Administrator of its tenant; refusal logged; Customer file stored encrypted, kept 30 days; names and phone numbers masked in the report; No full phone number, name or secret in the logs of an import or connector call |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-011-C08, TC-INT02-011-C09, TC-INT02-011-P01, TC-INT02-011-P02, TC-INT02-011-P03, TC-INT02-011-S01, TC-INT02-011-S02, TC-INT02-011-S03). The security test TC-INT02-011-S01 of AC-SEC-INT02-X-03 passes, and `@owasp A01 AC-SEC-INT02-X-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-011-S02 of AC-SEC-INT02-X-08 passes, and `@owasp A02 AC-SEC-INT02-X-08` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-INT02-011-S03 of AC-SEC-INT02-X-09 passes, and `@owasp A09 AC-SEC-INT02-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-011-BE-02 ImportHistoryQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/integrations/import-history-query.dto.ts` (StrictValidationPipe). Test file: `apps/admin-api/src/dtos/integrations/import-history-query.dto.spec.ts`. |
| Classes and methods | ImportHistoryQueryDto: schema |
| What to do | `schema`:<br>1. page: whole number 1 or more; pageSize: whole number 1 to 100 (story maximum); sort: a name from ImportHistoryFields only.<br>2. Unknown fields are refused. |
| Depends on | ImportHistoryFields (ST-INT02-011-BE-04) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT02-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/import-history-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-011-BE-03 CustomerImportTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/customer-import.transformer.ts` (ResponseMapper). Test file: `apps/admin-api/src/transformer/customer-import.transformer.spec.ts`. |
| Classes and methods | CustomerImportTransformer: toResult, toHistoryItem |
| What to do | `toResult`: Return importId, state, added, updated, refused counts, times and the refused rows of the page: row number, Customer ID, field, reason, masked name and masked phone.<br>`toHistoryItem`: Return importId, started time, layout name, file name, sender (user name or 'scheduled'), counts and state; never the file reference or the checksum. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-INT02-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/transformer/customer-import.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-011-BE-04 ImportHistoryFields

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/constants/import-history-fields.constant.ts` (SortFilterWhitelist). Test file: `libs/integrations/src/constants/import-history-fields.constant.spec.ts`. |
| Classes and methods | ImportHistoryFields: names |
| What to do | 1. Sort names: startedAt, state, added, refused (suggested list); the default is startedAt, newest first.<br>2. Used by SortFilterWhitelist.assertSort. |
| Depends on | SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-INT02-011. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/constants/import-history-fields.constant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-011-BE-05 CustomerImportReport

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/customer-import-report.service.ts` (BaseModel, TenantContext, LogMasker). Test file: `libs/integrations/src/services/customer-import-report.service.spec.ts`. |
| Classes and methods | CustomerImportReport: forImport, history |
| What to do | `forImport`:<br>1. Read the import (tenant filter).<br>2. Read the refused rows page by page (RefusedRowRepository.pageForImport).<br>3. Names and phone numbers are masked by the platform rule for roles that may not see them in full; the counts and reasons are shown as stored.<br>`history`:<br>1. Sort and filter names are checked against ImportHistoryFields (SortFilterWhitelist.assertSort); page size at most 100.<br>2. Return the tenant's imports newest first, one page at a time, with the total. |
| Depends on | CustomerImportRepository.findById (ST-INT02-008-BE-10); RefusedRowRepository.pageForImport (ST-INT02-009-BE-15); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); ImportHistoryFields (ST-INT02-011-BE-04) |
| Test first | Cases TC-INT02-011-J01, TC-INT02-011-J02, TC-INT02-011-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-import-report.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-011-J01, TC-INT02-011-J02, TC-INT02-011-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-011-BE-01 | AC-US-INT02-011-01, AC-US-INT02-011-02, AC-US-INT02-011-03, AC-US-INT02-011-04, {blue}AC-US-INT02-011-05, AC-US-INT02-011-06 | TC-INT02-011-P01, TC-INT02-011-P02, TC-INT02-011-P03, TC-INT02-011-S01, TC-INT02-011-S02, TC-INT02-011-S03, TC-INT02-011-C08, TC-INT02-011-C09 | `apps/admin-api/src/controllers/integrations/customer-import-report.controller.ts` | section 6, slice 11 |
| ST-INT02-011-BE-02 | - | - | `apps/admin-api/src/dtos/integrations/import-history-query.dto.ts` | section 6, slice 11 |
| ST-INT02-011-BE-03 | - | - | `apps/admin-api/src/transformer/customer-import.transformer.ts` | section 6, slice 11 |
| ST-INT02-011-BE-04 | - | - | `libs/integrations/src/constants/import-history-fields.constant.ts` | section 6, slice 11 |
| ST-INT02-011-BE-05 | AC-US-INT02-011-01, AC-US-INT02-011-02, AC-US-INT02-011-03 | TC-INT02-011-J01, TC-INT02-011-J02, TC-INT02-011-J03 | `libs/integrations/src/services/customer-import-report.service.ts` | section 6, slice 11 |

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
| TBD-INT02-C08/TBD-INT02-C09 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
