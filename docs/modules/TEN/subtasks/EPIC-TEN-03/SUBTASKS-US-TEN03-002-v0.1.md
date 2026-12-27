# Sub-tasks · US-TEN03-002 Platform lists customers and shows one customer record with the mobile number masked (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-002 Platform lists customers and shows one customer record with the mobile number masked (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 13 (6 security) |
| Contracts | API-RES-02, API-RES-03 |
| Items decided later (TBD) | TBD-TEN03-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-002-01 | AC-TEN03-36-01 | Given a Tenant Administrator, when the customers list is requested (API-RES-02), then it returns only customers of the own tenant with Name, Customer ID, masked mobile, Dealer, Stage, Progress percent and Registered date, in pages. | TC-TEN03-002-J01 | TC-TEN03-002-P01 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-02 | AC-TEN03-36-02 | Given a customer with the mobile number +91 98765 44821, when any list, record or export returns it to staff, then only the last four digits show, as +91 ******4821, and the full number is never returned. | TC-TEN03-002-J02 | TC-TEN03-002-P02 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-03 | AC-TEN03-36-03 | Given a search by name or Customer ID, a dealer and a stage, when the list is requested, then only matching customers are returned; the stage is Awareness, Education, Assessment or Completed. | TC-TEN03-002-J03 | TC-TEN03-002-P03 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-04 | AC-TEN03-36-05 | Given a customer in the list, when the customer record is requested (API-RES-03), then it returns the name, masked mobile, dealer, registered date, the status of each stage (Done, In progress, Not started), the quiz score out of 10 and the certificate serial number or 'Not issued'. | TC-TEN03-002-J04 | TC-TEN03-002-P04 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-05 | AC-TEN03-36-06 | Given a customer id of another tenant, when the record is requested, then it answers as not found. | TC-TEN03-002-J05 | TC-TEN03-002-P05 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-06 | AC-TEN03-36-08 | Given a customer who skipped questions, when the record is returned, then it states the number of skipped questions, that a skipped question counts as not correct, the resulting score out of 10, the pass mark, and that the customer can take the quiz again. | TC-TEN03-002-J06 | TC-TEN03-002-P06 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-07 | AC-TEN03-36-10 | Given a search or filter that matches no customer, when the list is requested, then the answer is an empty list with a total of 0 and no error. | TC-TEN03-002-J07 | TC-TEN03-002-P07 | ST-TEN03-002-BE-03, ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-08 | AC-SEC-TEN03-36-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-02, API-RES-03 or API-RES-07 is called directly, then it is refused and a security-log entry is written. | TC-TEN03-002-S01 (security) | - | ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-09 | AC-SEC-TEN03-36-02 | Given a customer id of another tenant, when the record or export is asked for, then nothing is returned. | TC-TEN03-002-S02 (security) | - | ST-TEN03-002-BE-02 |
| AC-US-TEN03-002-10 | AC-SEC-TEN03-36-03 | Given the mobile number, when a response, a log line or an export is produced, then it is masked or left out. | TC-TEN03-002-S03 (security) | - | ST-TEN03-002-BE-07 |
| AC-US-TEN03-002-11 | AC-SEC-TEN03-36-04 | Given the customer list and record responses, when they are returned, then they carry the no-store header. | TC-TEN03-002-S04 (security) | - | ST-TEN03-002-BE-08 |
| AC-US-TEN03-002-12 | AC-SEC-TEN03-36-05 | Given a search text with quote, comment or markup characters, when the list is searched, then it is plain text and no query changes; a sort or filter name not on the list is refused. | TC-TEN03-002-S05 (security) | - | ST-TEN03-002-BE-03, ST-TEN03-002-BE-04 |
| AC-US-TEN03-002-13 | AC-SEC-TEN03-36-09 | Given a record is opened or an export is started, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN03-002-S06 (security) | - | ST-TEN03-002-BE-08 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-02 | TC-TEN03-002-C02 | ST-TEN03-002-BE-08 |
| API-RES-03 | TC-TEN03-002-C03 | ST-TEN03-002-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-TEN03-002-BE-03 |
| AuditInterceptor | ST-PLT01-012-BE-03 | ST-TEN03-002-BE-08 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN03-002-BE-02, ST-TEN03-002-BE-03 |
| LogMasker | ST-PLT01-011-BE-02 | ST-TEN03-002-BE-07 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-TEN03-002-BE-08 |
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-TEN03-002-BE-03 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN03-002-BE-07 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN03-002-BE-08 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-TEN03-002-BE-03 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-TEN03-002-BE-03 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TEN03-002-BE-03 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN03-002-BE-04, ST-TEN03-002-BE-05, ST-TEN03-002-BE-06 |

## 4. Work order (test first)

Start with card ST-TEN03-002-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-002-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-002-BE-02 | TC-TEN03-002-S02 | CustomerReportRepository: findPage, findOne, stagesOf, quizOf |
| 2 | ST-TEN03-002-BE-01 | supporting unit test | CustomerListFields: sortNames, filterNames |
| 3 | ST-TEN03-002-BE-03 | TC-TEN03-002-J01, TC-TEN03-002-J02, TC-TEN03-002-J03, TC-TEN03-002-J04, TC-TEN03-002-J05, TC-TEN03-002-J06, TC-TEN03-002-J07, TC-TEN03-002-S05 | CustomerReportQuery: list, record |
| 4 | ST-TEN03-002-BE-04 | TC-TEN03-002-S05 | CustomerListQueryDto: schema |
| 5 | ST-TEN03-002-BE-05 | supporting unit test | CustomerListItemDto: (response shape) |
| 6 | ST-TEN03-002-BE-06 | supporting unit test | CustomerRecordDto: (response shape) |
| 7 | ST-TEN03-002-BE-07 | TC-TEN03-002-S03 | CustomerReportTransformer: toItem, toRecord |
| 8 | ST-TEN03-002-BE-08 | TC-TEN03-002-P01, TC-TEN03-002-P02, TC-TEN03-002-P03, TC-TEN03-002-P04, TC-TEN03-002-P05, TC-TEN03-002-P06, TC-TEN03-002-P07, TC-TEN03-002-S01, TC-TEN03-002-S04, TC-TEN03-002-S06, TC-TEN03-002-C02, TC-TEN03-002-C03 | CustomerReportController: list, record |

## 5. The sub-tasks

### ST-TEN03-002-BE-01 CustomerListFields

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/reports/src/constants/customer-list-fields.ts` (new). Test file: `backend/libs/reports/src/constants/customer-list-fields.spec.ts`. |
| Classes and methods | CustomerListFields: sortNames, filterNames |
| What to do | `sortNames`: Return the fixed list: name, dealer, stage, progress, registered date (suggested; the HF table columns).<br>`filterNames`: Return the fixed list: search text, dealer, stage; stage values are Awareness, Education, Assessment and Completed (point P-4). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/constants/customer-list-fields.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-02 CustomerReportRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/repositories/customer-report/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/reports/src/repositories/customer-report/.spec.ts`. |
| Classes and methods | CustomerReportRepository: findPage, findOne, stagesOf, quizOf |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`findPage`:<br>1. Read table customer_report by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`findOne`:<br>1. Read table customer_report by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`stagesOf`:<br>1. Query table customer_report through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5.<br>`quizOf`:<br>1. Query table customer_report through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-TEN03-002-S02. Integration test on the test database: each method with two tenants; the other tenant's rows never appear. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/repositories/customer-report/` |
| OWASP | A01 · AC-SEC-TEN03-36-02 · A customer id of another tenant returns nothing for the record or the export |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-002-S02). The security test TC-TEN03-002-S02 of AC-SEC-TEN03-36-02 passes, and `@owasp A01 AC-SEC-TEN03-36-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-03 CustomerReportQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/reports/src/services/customer-report-query.service.ts` (new). Test file: `backend/libs/reports/src/services/customer-report-query.service.spec.ts`. |
| Classes and methods | CustomerReportQuery: list, record |
| What to do | **Call SearchTerm.toLikePattern** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05) for control A03; do not rebuild it.<br>`list`: Validate filters (SortFilterWhitelist.assertFilter: dealer, stage; stages are Awareness, Education, Assessment and Completed); search text is plain text and no query changes (SearchTerm.toLikePattern); page size at most 100 (RequestLimitsPolicy.assertWithin); read the page with stage and progress (CustomerReportRepository.findPage, tenant filter by BaseModel.forTenant); decrypt the name (FieldCipher.decrypt)<br>`record`: Read one customer of the tenant (a customer id of another tenant gives not found, nothing is returned: CustomerReportRepository.findOne); read the stages (stagesOf) and the quiz with the skipped-question count (quizOf) and the certificate serial; count a refused cross-tenant id (SecurityEventEmitter.emit) |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CustomerReportRepository.findPage (ST-TEN03-002-BE-02); FieldCipher.decrypt (owner epic or framework; use the stand-in port until it exists); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) |
| Test first | Cases TC-TEN03-002-J01, TC-TEN03-002-J02, TC-TEN03-002-J03, TC-TEN03-002-J04, TC-TEN03-002-J05, TC-TEN03-002-J06, TC-TEN03-002-J07, TC-TEN03-002-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/services/customer-report-query.service.ts` |
| OWASP | A03 · AC-SEC-TEN03-36-05 · A search text with quote, comment or markup characters is plain text and changes no query; a sort or filter not on the list is refused |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-002-J01, TC-TEN03-002-J02, TC-TEN03-002-J03, TC-TEN03-002-J04, TC-TEN03-002-J05, TC-TEN03-002-J06, TC-TEN03-002-J07, TC-TEN03-002-S05). The security test TC-TEN03-002-S05 of AC-SEC-TEN03-36-05 passes, and `@owasp A03 AC-SEC-TEN03-36-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-04 CustomerListQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.spec.ts`. |
| Classes and methods | CustomerListQueryDto: schema |
| What to do | `schema`:<br>1. The fields of API-RES-02 (name, type, required, rule):<br>2. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>3. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>4. field search (query) : string, up to 80 : required no : Name or Customer ID; plain text<br>5. field dealer (query) : string : required no : A dealer of the tenant<br>6. field stage (query) : awareness / education / assessment / completed : required no : Stage names of the programme<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN03-002-S05. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-002-S05). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-05 CustomerListItemDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/customer-list-item.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/customer-list-item.dto.spec.ts`. |
| Classes and methods | CustomerListItemDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-RES-02 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>4. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>5. field search (query) : string, up to 80 : required no : Name or Customer ID; plain text<br>6. field dealer (query) : string : required no : A dealer of the tenant<br>7. field stage (query) : awareness / education / assessment / completed : required no : Stage names of the programme<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/customer-list-item.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-06 CustomerRecordDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/reports/customer-record.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/customer-record.dto.spec.ts`. |
| Classes and methods | CustomerRecordDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-RES-03 (name, type, required, rule):<br>3. field customerId (path) : string : required yes : A customer of the signed-in tenant; any other id answers as not found<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/customer-record.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-07 CustomerReportTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/customer-report.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/customer-report.transformer.spec.ts`. |
| Classes and methods | CustomerReportTransformer: toItem, toRecord |
| What to do | **Call MobileMasker.forDisplay (LLD-EPIC-CUS-01)** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>**Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A02; do not rebuild it.<br>`toItem`: Mask the mobile number on the server before it is placed in the answer (MobileMasker.forDisplay: last four digits only); the full number is never in a response, a log line (LogMasker.mask) or an export<br>`toRecord`:<br>1. Return only what the contract answers: 200 {data:[{customerId, name, maskedMobile, dealer, stage, progressPercent, registeredAt}], meta:{total, nextCursor}} (suggested shape); maskedMobile is the last four digits only, for example +91 4821<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | MobileMasker.forDisplay (owner epic or framework; use the stand-in port until it exists); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-TEN03-002-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/transformer/customer-report.transformer.ts` |
| OWASP | A02 · AC-SEC-TEN03-36-03 · The mobile number is masked or left out of every response, log line and export |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-002-S03). The security test TC-TEN03-002-S03 of AC-SEC-TEN03-36-03 passes, and `@owasp A02 AC-SEC-TEN03-36-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-002-BE-08 CustomerReportController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/reports/customer-report.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/customer-report.controller.spec.ts`. |
| Classes and methods | CustomerReportController: list, record |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call NoStoreInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>**Call AuditInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03) for control A09; do not rebuild it.<br>`list`: Role check; @NoStore so that the list and the record carry the no-store header (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from the token; one call to the query<br>`record`: Role check; @NoStore so that the list and the record carry the no-store header (NoStoreInterceptor); @Audited('customer.record.open') on record (AuditInterceptor); tenant from the token; one call to the query<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AuditInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03); CustomerReportQuery (ST-TEN03-002-BE-03); CustomerListQueryDto (ST-TEN03-002-BE-04); CustomerListItemDto (ST-TEN03-002-BE-05); CustomerRecordDto (ST-TEN03-002-BE-06); CustomerReportTransformer (ST-TEN03-002-BE-07) |
| Test first | Cases TC-TEN03-002-C02, TC-TEN03-002-C03, TC-TEN03-002-P01, TC-TEN03-002-P02, TC-TEN03-002-P03, TC-TEN03-002-P04, TC-TEN03-002-P05, TC-TEN03-002-P06, TC-TEN03-002-P07, TC-TEN03-002-S01, TC-TEN03-002-S04, TC-TEN03-002-S06. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/customer-report.controller.ts` |
| OWASP | A01, A02, A09 · AC-SEC-TEN03-36-01; AC-SEC-TEN03-36-04; AC-SEC-TEN03-36-09 · Only a Tenant Administrator of the tenant may list or open customers, or start an export; any other caller is refused and a security log entry is written; The customer list and record responses carry the no-store header; Opening a customer record and starting or downloading an export each write an audit entry with who, what, when and result |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-002-C02, TC-TEN03-002-C03, TC-TEN03-002-P01, TC-TEN03-002-P02, TC-TEN03-002-P03, TC-TEN03-002-P04, TC-TEN03-002-P05, TC-TEN03-002-P06, TC-TEN03-002-P07, TC-TEN03-002-S01, TC-TEN03-002-S04, TC-TEN03-002-S06). The security test TC-TEN03-002-S01 of AC-SEC-TEN03-36-01 passes, and `@owasp A01 AC-SEC-TEN03-36-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN03-002-S04 of AC-SEC-TEN03-36-04 passes, and `@owasp A02 AC-SEC-TEN03-36-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TEN03-002-S06 of AC-SEC-TEN03-36-09 passes, and `@owasp A09 AC-SEC-TEN03-36-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-002-BE-01 | - | - | `backend/libs/reports/src/constants/customer-list-fields.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-02 | AC-US-TEN03-002-09 | TC-TEN03-002-S02 | `backend/libs/reports/src/repositories/customer-report/` | section 6, slice 2 |
| ST-TEN03-002-BE-03 | AC-US-TEN03-002-01, AC-US-TEN03-002-02, AC-US-TEN03-002-03, AC-US-TEN03-002-04, AC-US-TEN03-002-05, AC-US-TEN03-002-06, AC-US-TEN03-002-07, AC-US-TEN03-002-12 | TC-TEN03-002-J01, TC-TEN03-002-J02, TC-TEN03-002-J03, TC-TEN03-002-J04, TC-TEN03-002-J05, TC-TEN03-002-J06, TC-TEN03-002-J07, TC-TEN03-002-S05 | `backend/libs/reports/src/services/customer-report-query.service.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-04 | AC-US-TEN03-002-12 | TC-TEN03-002-S05 | `backend/apps/admin-api/src/dtos/reports/customer-list-query.dto.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-05 | - | - | `backend/apps/admin-api/src/dtos/reports/customer-list-item.dto.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-06 | - | - | `backend/apps/admin-api/src/dtos/reports/customer-record.dto.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-07 | AC-US-TEN03-002-10 | TC-TEN03-002-S03 | `backend/apps/admin-api/src/transformer/customer-report.transformer.ts` | section 6, slice 2 |
| ST-TEN03-002-BE-08 | AC-US-TEN03-002-01, AC-US-TEN03-002-02, AC-US-TEN03-002-03, AC-US-TEN03-002-04, AC-US-TEN03-002-05, AC-US-TEN03-002-06, AC-US-TEN03-002-07, AC-US-TEN03-002-08, AC-US-TEN03-002-11, AC-US-TEN03-002-13 | TC-TEN03-002-P01, TC-TEN03-002-P02, TC-TEN03-002-P03, TC-TEN03-002-P04, TC-TEN03-002-P05, TC-TEN03-002-P06, TC-TEN03-002-P07, TC-TEN03-002-S01, TC-TEN03-002-S04, TC-TEN03-002-S06, TC-TEN03-002-C02, TC-TEN03-002-C03 | `backend/apps/admin-api/src/controllers/reports/customer-report.controller.ts` | section 6, slice 2 |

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
| TBD-TEN03-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
