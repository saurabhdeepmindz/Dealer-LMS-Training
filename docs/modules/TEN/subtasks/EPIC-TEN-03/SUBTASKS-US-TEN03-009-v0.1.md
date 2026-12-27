# Sub-tasks · US-TEN03-009 Tenant administrator sees who registered and where each customer is (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-009 Tenant administrator sees who registered and where each customer is (phase 2) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 6 (1 security) |
| Contracts | API-RES-02, API-RES-03, API-RES-07, API-RES-08 |
| Items decided later (TBD) | TBD-TEN03-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-009-01 | AC-TEN03-36-04 | Given the list is shown, when the page loads, then the title reads 'Customers (1,240)' with the total, the page offers Search name or customer ID, All dealers and All stages, and a row opens the customer record. | TC-TEN03-009-J01 | TC-TEN03-009-E01 | ST-TEN03-009-FE-02 |
| AC-US-TEN03-009-02 | AC-TEN03-36-07 | Given the customer record panel, when it opens, then it shows the customer name, Customer ID, a Stages block with Awareness, Education and Assessment, the quiz score, the certificate field, a Privacy note and a Close button. | TC-TEN03-009-J02 | TC-TEN03-009-E02 | ST-TEN03-009-FE-02 |
| AC-US-TEN03-009-03 | AC-TEN03-36-09 | Given a customer who skipped 3 questions and scored 5 of 10 with a pass mark of 7, when the panel opens, then a notice reads '3 questions skipped' with the same explanation and the certificate shows 'Not issued'. | TC-TEN03-009-J03 | TC-TEN03-009-E03 | ST-TEN03-009-FE-02 |
| AC-US-TEN03-009-04 | AC-TEN03-36-11 | Given a search that matches no customer, when the page shows it, then it reads 'No customer matches', names the searched text, shows 'Customers (0)' and offers Clear the search and filters. | TC-TEN03-009-J04 | TC-TEN03-009-E04 | ST-TEN03-009-FE-02 |
| AC-US-TEN03-009-05 | AC-TEN03-36-14 | Given the page, when it shows the privacy note, then it reads that staff never see the full mobile number and that the export has none (T-D10). | TC-TEN03-009-J05 | TC-TEN03-009-E05 | ST-TEN03-009-FE-02 |
| AC-US-TEN03-009-06 | AC-SEC-TEN03-36-06 | Given a customer name with a script string, when it is shown in the list or panel, then it is shown as text and does not run. | TC-TEN03-009-S01 (security) | - | ST-TEN03-009-FE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-02 | TC-TEN03-009-C02 | ST-TEN03-009-FE-02 |
| API-RES-03 | TC-TEN03-009-C03 | ST-TEN03-009-FE-02 |
| API-RES-07 | TC-TEN03-009-C07 | ST-TEN03-009-FE-02 |
| API-RES-08 | TC-TEN03-009-C08 | ST-TEN03-009-FE-02 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN03-009-FE-02:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-36-main | TEN-36 Customers and progress (main) | HF-TEN-36-customers-and-progress.html |
| UX-TEN-36-customer-record | TEN-36-record Customers, one customer record | HF-TEN-36-customers-and-progress.html#customer-record |
| UX-TEN-36-customer-who-skipped-questions | TEN-36-skipped Customers, record with skipped questions | HF-TEN-36-customers-and-progress.html#customer-who-skipped-questions |
| UX-TEN-36-no-customer-matches | TEN-36-none Customers, no customer found | HF-TEN-36-customers-and-progress.html#no-customer-matches |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN03-009-FE-04, ST-TEN03-009-FE-05 |

## 4. Work order (test first)

Start with card ST-TEN03-009-FE-02: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-009-FE-02 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-009-FE-13 | supporting unit test | ReportTypes: (types) |
| 2 | ST-TEN03-009-FE-12 | supporting unit test | customerFilterSchema: parse |
| 3 | ST-TEN03-009-FE-11 | supporting unit test | ReportsService: customers, customer, certificates, revoke, startExport, exportState |
| 4 | ST-TEN03-009-FE-08 | supporting unit test | useCustomers: query |
| 5 | ST-TEN03-009-FE-09 | supporting unit test | useCustomerRecord: query |
| 6 | ST-TEN03-009-FE-10 | supporting unit test | useExport: mutate, poll |
| 7 | ST-TEN03-009-FE-02 | TC-TEN03-009-E01, TC-TEN03-009-J01, TC-TEN03-009-E02, TC-TEN03-009-J02, TC-TEN03-009-E03, TC-TEN03-009-J03, TC-TEN03-009-E04, TC-TEN03-009-J04, TC-TEN03-009-E05, TC-TEN03-009-J05, TC-TEN03-009-C02, TC-TEN03-009-C03, TC-TEN03-009-C07, TC-TEN03-009-C08 | CustomersPage: render |
| 8 | ST-TEN03-009-FE-03 | supporting unit test | CustomersSearchBar: render |
| 9 | ST-TEN03-009-FE-04 | TC-TEN03-009-S01 | CustomersTable: render |
| 10 | ST-TEN03-009-FE-05 | supporting unit test | CustomerRecordPanel: render |
| 11 | ST-TEN03-009-FE-06 | supporting unit test | SkippedQuestionsNote: render |
| 12 | ST-TEN03-009-FE-07 | supporting unit test | ExportMenu: render |
| 13 | ST-TEN03-009-FE-01 | supporting unit test | CustomersRoute: render |

## 5. The sub-tasks

### ST-TEN03-009-FE-01 CustomersRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/results/customers/page.tsx` (new). |
| Classes and methods | CustomersRoute: render |
| What to do | `render`: Return CustomersPage; no logic and no data call here. |
| Depends on | CustomersPage (ST-TEN03-009-FE-02) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/app/(console)/results/customers/page.tsx` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks the whole screen; UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-02 CustomersPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/CustomersPage/` (new). Test file: `frontend/src/features/reports/components/CustomersPage/.test.ts`. |
| Classes and methods | CustomersPage: render |
| What to do | `render`: Read page, search and filters from the address; call useCustomers; show the table, the count in the heading and the empty state; a mobile number is shown only as the masked value the server sent; the list is paged by cursor and never filtered on the page (rule B19)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useCustomers (ST-TEN03-009-FE-08); CustomersTable (ST-TEN03-009-FE-04); CustomersSearchBar (ST-TEN03-009-FE-03); ReportsService.customers (ST-TEN03-009-FE-11) |
| Test first | Cases TC-TEN03-009-C02, TC-TEN03-009-C03, TC-TEN03-009-C07, TC-TEN03-009-C08, TC-TEN03-009-E01, TC-TEN03-009-E02, TC-TEN03-009-E03, TC-TEN03-009-E04, TC-TEN03-009-E05, TC-TEN03-009-J01, TC-TEN03-009-J02, TC-TEN03-009-J03, TC-TEN03-009-J04, TC-TEN03-009-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CustomersPage/` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Heading with the count and the Export button; UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-009-C02, TC-TEN03-009-C03, TC-TEN03-009-C07, TC-TEN03-009-C08, TC-TEN03-009-E01, TC-TEN03-009-E02, TC-TEN03-009-E03, TC-TEN03-009-E04, TC-TEN03-009-E05, TC-TEN03-009-J01, TC-TEN03-009-J02, TC-TEN03-009-J03, TC-TEN03-009-J04, TC-TEN03-009-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-03 CustomersSearchBar (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/components/CustomersSearchBar/` (new). Test file: `frontend/src/features/reports/components/CustomersSearchBar/.test.ts`. |
| Classes and methods | CustomersSearchBar: render |
| What to do | `render`: Fields: search text, dealer, stage (Awareness, Education, Assessment, Completed); each change updates the address and is parsed by customerFilterSchema. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CustomersSearchBar/` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Search and filters (dealer, stage); UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-04 CustomersTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/CustomersTable/` (new). Test file: `frontend/src/features/reports/components/CustomersTable/.test.ts`. |
| Classes and methods | CustomersTable: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Show name and dealer through OutputEncoder.render (a script string in a customer name is text and does not run); a row opens the record |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TEN03-009-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CustomersTable/` |
| OWASP | A03 · AC-SEC-TEN03-36-06 · A customer name with a script string is shown as text in the list and the panel and does not run |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Customers table (name, masked mobile, dealer, stage, progress, registered); UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-009-S01). The security test TC-TEN03-009-S01 of AC-SEC-TEN03-36-06 passes, and `@owasp A03 AC-SEC-TEN03-36-06` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-05 CustomerRecordPanel (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/components/CustomerRecordPanel/` (new). Test file: `frontend/src/features/reports/components/CustomerRecordPanel/.test.ts`. |
| Classes and methods | CustomerRecordPanel: render |
| What to do | `render`: Open the record (useCustomerRecord, API-RES-03); show the stages, the quiz score and the skipped-question note, and the certificate serial with a link to the certificate register; show the errors of API-RES-03 |
| Depends on | useCustomerRecord (ST-TEN03-009-FE-09); SkippedQuestionsNote (ST-TEN03-009-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/CustomerRecordPanel/` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Customer record drawer (stages, quiz, certificate); UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-06 SkippedQuestionsNote (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/components/SkippedQuestionsNote/` (new). Test file: `frontend/src/features/reports/components/SkippedQuestionsNote/.test.ts`. |
| Classes and methods | SkippedQuestionsNote: render |
| What to do | `render`: Show the count sent by the server with the fixed rule that skipping counts as not correct (state: record with skipped questions); shown only when the count is above zero. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/SkippedQuestionsNote/` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Skipped-question note; UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-07 ExportMenu (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/components/ExportMenu/` (new). Test file: `frontend/src/features/reports/components/ExportMenu/.test.ts`. |
| Classes and methods | ExportMenu: render |
| What to do | `render`: Start the export with the filters of the page (useExport, API-RES-07), poll the state (API-RES-08) and offer the short-lived address when ready; the file is never built on the page; show the errors of API-RES-07 |
| Depends on | useExport (ST-TEN03-009-FE-10); ReportsService.startExport (ST-TEN03-009-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/components/ExportMenu/` |
| HF reference | HF-TEN-36-customers-and-progress.html; states main, customer-record, customer-who-skipped-questions, no-customer-matches; blocks Heading with the count and the Export button; UX cases UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-08 useCustomers (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/hooks/useCustomers.ts` (new). Test file: `frontend/src/features/reports/hooks/useCustomers.test.ts`. |
| Classes and methods | useCustomers: query |
| What to do | `query`: Call ReportsService.customers with the filters and the cursor from the address; return rows and the count. |
| Depends on | ReportsService.customers (ST-TEN03-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useCustomers.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-09 useCustomerRecord (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/hooks/useCustomerRecord.ts` (new). Test file: `frontend/src/features/reports/hooks/useCustomerRecord.test.ts`. |
| Classes and methods | useCustomerRecord: query |
| What to do | `query`: Call ReportsService.customer with the customer id; keep the answer only while the panel is open; never write it to local storage. |
| Depends on | ReportsService.customer (ST-TEN03-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useCustomerRecord.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-10 useExport (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/reports/hooks/useExport.ts` (new). Test file: `frontend/src/features/reports/hooks/useExport.test.ts`. |
| Classes and methods | useExport: mutate, poll |
| What to do | `mutate`: Call ReportsService.startExport with the report type, the filters of the page and an Idempotency-Key; show the 409 that names a running job.<br>`poll`:<br>1. Call ReportsService.exportState every few seconds (suggested) until ready or failed; stop when the page closes.<br>2. When ready, offer the short-lived address once; the file is never built on the page. |
| Depends on | ReportsService.startExport (ST-TEN03-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/hooks/useExport.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-11 ReportsService (phase 2)

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/reports/services/reports.service.ts` (new). Test file: `frontend/src/features/reports/services/reports.service.test.ts`. |
| Classes and methods | ReportsService: customers, customer, certificates, revoke, startExport, exportState |
| What to do | `customers`: GET the customers route (API-RES-02) with filters and cursor through the shared api client.<br>`customer`: GET the record route (API-RES-03) with the customer id; the answer carries the masked mobile number only.<br>`certificates`: GET the certificates route (API-RES-04) with filters and cursor.<br>`revoke`: POST the revoke route (API-RES-05) with the id, the reason and an Idempotency-Key.<br>`startExport`: POST the exports route (API-RES-07) with the type, the filters and an Idempotency-Key; return the job id and the status path.<br>`exportState`: GET the export state route (API-RES-08); return the state and, when ready, the short-lived address. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/services/reports.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-12 customerFilterSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/schemas/customerFilterSchema.ts` (new). Test file: `frontend/src/features/reports/schemas/customerFilterSchema.test.ts`. |
| Classes and methods | customerFilterSchema: parse |
| What to do | `parse`: Accept plain text up to the length limit and a stage from the fixed list; an unknown value is dropped; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/schemas/customerFilterSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-009-FE-13 ReportTypes (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/reports/types/report.types.ts` (new). Test file: `frontend/src/features/reports/types/report.types.test.ts`. |
| Classes and methods | ReportTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 9: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN03-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/reports/types/report.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-36-customers-and-progress.html; UX-TEN-36-main, UX-TEN-36-customer-record, UX-TEN-36-customer-who-skipped-questions, UX-TEN-36-no-customer-matches) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-009-FE-01 | - | - | `frontend/src/app/(console)/results/customers/page.tsx` | section 6, slice 9 |
| ST-TEN03-009-FE-02 | AC-US-TEN03-009-01, AC-US-TEN03-009-02, AC-US-TEN03-009-03, AC-US-TEN03-009-04, AC-US-TEN03-009-05 | TC-TEN03-009-E01, TC-TEN03-009-J01, TC-TEN03-009-E02, TC-TEN03-009-J02, TC-TEN03-009-E03, TC-TEN03-009-J03, TC-TEN03-009-E04, TC-TEN03-009-J04, TC-TEN03-009-E05, TC-TEN03-009-J05, TC-TEN03-009-C02, TC-TEN03-009-C03, TC-TEN03-009-C07, TC-TEN03-009-C08 | `frontend/src/features/reports/components/CustomersPage/` | section 6, slice 9 |
| ST-TEN03-009-FE-03 | - | - | `frontend/src/features/reports/components/CustomersSearchBar/` | section 6, slice 9 |
| ST-TEN03-009-FE-04 | AC-US-TEN03-009-06 | TC-TEN03-009-S01 | `frontend/src/features/reports/components/CustomersTable/` | section 6, slice 9 |
| ST-TEN03-009-FE-05 | - | - | `frontend/src/features/reports/components/CustomerRecordPanel/` | section 6, slice 9 |
| ST-TEN03-009-FE-06 | - | - | `frontend/src/features/reports/components/SkippedQuestionsNote/` | section 6, slice 9 |
| ST-TEN03-009-FE-07 | - | - | `frontend/src/features/reports/components/ExportMenu/` | section 6, slice 9 |
| ST-TEN03-009-FE-08 | - | - | `frontend/src/features/reports/hooks/useCustomers.ts` | section 6, slice 9 |
| ST-TEN03-009-FE-09 | - | - | `frontend/src/features/reports/hooks/useCustomerRecord.ts` | section 6, slice 9 |
| ST-TEN03-009-FE-10 | - | - | `frontend/src/features/reports/hooks/useExport.ts` | section 6, slice 9 |
| ST-TEN03-009-FE-11 | - | - | `frontend/src/features/reports/services/reports.service.ts` | section 6, slice 9 |
| ST-TEN03-009-FE-12 | - | - | `frontend/src/features/reports/schemas/customerFilterSchema.ts` | section 6, slice 9 |
| ST-TEN03-009-FE-13 | - | - | `frontend/src/features/reports/types/report.types.ts` | section 6, slice 9 |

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
