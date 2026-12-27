# Sub-tasks · US-DLR01-001 Dealer Administrator reads the dealer dashboard and funnel

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-001 Dealer Administrator reads the dealer dashboard and funnel |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 10 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-DLR01-001-01 | AC-DLR01-X-01 | Given a Dealer Administrator, when they request the dashboard for a period, then the platform returns the number of sign-ins, modules started, modules completed and the funnel counts Signed in, Awareness, Education, Assessment, counting only customers of their own dealer. | TC-DLR01-001-J01 | TC-DLR01-001-P01 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-02 | AC-DLR01-X-02 | Given sample figures of a dealer (120 signed in, 70 finished Awareness, 40 finished Education, 25 passed the assessment), when the funnel is read, then each step is a count of customers who reached it and no step is larger than the one before. | TC-DLR01-001-J02 | TC-DLR01-001-P02 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-03 | AC-DLR01-X-03 | Given the dashboard, when recent activity is requested, then it lists the latest customers with name only, and no phone number, e-mail, vehicle or other personal detail. | TC-DLR01-001-J03 | TC-DLR01-001-P03 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-04 | AC-DLR01-X-04 | Given a dealer with no customers in the period, when the dashboard is requested, then every count is zero and the funnel is empty with a normal answer. | TC-DLR01-001-J04 | TC-DLR01-001-P04 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-05 | AC-DLR01-X-05 | Given a period of this month, last month or a custom start and end date, when it is sent, then only events inside the period are counted; the start day and the end day are included. | TC-DLR01-001-J05 | TC-DLR01-001-P05 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| {blue}AC-US-DLR01-001-06{/blue} | AC-DLR01-X-06 | {blue}Given a custom period whose start is after its end, or longer than 366 days, or a date that is not a date, when it is sent, then it is refused with the field named and nothing is counted.{/blue} | TC-DLR01-001-J06 | TC-DLR01-001-P06 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| {blue}AC-US-DLR01-001-07{/blue} | AC-DLR01-X-07 | {blue}Given no period is sent, when the dashboard is requested, then this month is used and the answer states the period it used.{/blue} | TC-DLR01-001-J07 | TC-DLR01-001-P07 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-08 | AC-DLR01-X-10 | Given the sum of all dealers' figures of a tenant, when the dealer dashboards of two dealers are read, then each customer is counted for one dealer only (the dealer of entry). | TC-DLR01-001-J08 | TC-DLR01-001-P08 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| AC-US-DLR01-001-09 | AC-SEC-DLR01-X-06 | Given a recent-activity list, when it is returned, then it carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs. | TC-DLR01-001-S01 (security) | - | ST-DLR01-001-BE-03 |
| AC-US-DLR01-001-10 | AC-SEC-DLR01-X-08 | Given a period that is wrong in type, length or range or not on the allowed list, when it is sent, then it is refused with the field named. | TC-DLR01-001-S02 (security) | - | ST-DLR01-001-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-01 | TC-DLR01-001-C01 | ST-DLR01-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| LogMasker | ST-PLT01-011-BE-02 | ST-DLR01-001-BE-03 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-DLR01-001-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-DLR01-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-DLR01-001-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-001-BE-01, ST-DLR01-001-BE-04 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-001-BE-04 |

## 4. Work order (test first)

Start with card ST-DLR01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-001-BE-07 | supporting unit test | DealerParticipationReaderPort: counts, funnel, latestCustomerNames |
| 2 | ST-DLR01-001-BE-08 | supporting unit test | InMemoryDealerParticipationReader: seed, counts, funnel, latestCustomerNames |
| 3 | ST-DLR01-001-BE-05 | supporting unit test | ReportPeriodPolicy: parse |
| 4 | ST-DLR01-001-BE-06 | supporting unit test | FunnelPolicy: steps, assertNotLarger |
| 5 | ST-DLR01-001-BE-04 | TC-DLR01-001-J01, TC-DLR01-001-J02, TC-DLR01-001-J03, TC-DLR01-001-J04, TC-DLR01-001-J05, TC-DLR01-001-J06, TC-DLR01-001-J07, TC-DLR01-001-J08 | DealerDashboardQuery: read |
| 6 | ST-DLR01-001-BE-02 | TC-DLR01-001-S02 | DashboardQueryDto: rules |
| 7 | ST-DLR01-001-BE-03 | TC-DLR01-001-S01 | DealerDashboardTransformer: toBody |
| 8 | ST-DLR01-001-BE-01 | TC-DLR01-001-P01, TC-DLR01-001-P02, TC-DLR01-001-P03, TC-DLR01-001-P04, TC-DLR01-001-P05, TC-DLR01-001-P06, TC-DLR01-001-P07, TC-DLR01-001-P08, TC-DLR01-001-C01 | DealerDashboardController: get |
| 9 | ST-DLR01-001-BE-09 | supporting unit test | DealerDashboardSpec: assertNoPersonalDataBeyondName, assertPeriodRefused, assertFunnelNeverGrows |

## 5. The sub-tasks

### ST-DLR01-001-BE-01 DealerDashboardController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-dashboard.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-dashboard.controller.spec.ts`. |
| Classes and methods | DealerDashboardController: get |
| What to do | `get`:<br>1. Route needs dealer.console.read (RequirePermission); RouteGuard refuses any caller who is not a Dealer Administrator and writes the refusal to the security log.<br>2. Validate the query with DashboardQueryDto; a dealer id in the query, body or header is not a field and is refused or ignored (DealerScope).<br>3. Call DealerDashboardQuery.read; return the figures and the period used through DealerDashboardTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); DashboardQueryDto (ST-DLR01-001-BE-02); DealerScope (ST-DLR01-009-BE-01); DealerDashboardQuery.read (ST-DLR01-001-BE-04); DealerDashboardTransformer (ST-DLR01-001-BE-03) |
| Test first | Cases TC-DLR01-001-C01, TC-DLR01-001-P01, TC-DLR01-001-P02, TC-DLR01-001-P03, TC-DLR01-001-P04, TC-DLR01-001-P05, TC-DLR01-001-P06, TC-DLR01-001-P07, TC-DLR01-001-P08. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-dashboard.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-001-C01, TC-DLR01-001-P01, TC-DLR01-001-P02, TC-DLR01-001-P03, TC-DLR01-001-P04, TC-DLR01-001-P05, TC-DLR01-001-P06, TC-DLR01-001-P07, TC-DLR01-001-P08). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-02 DashboardQueryDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.spec.ts`. |
| Classes and methods | DashboardQueryDto: rules |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`rules`: StrictValidationPipe refuses a period that is wrong in type, length or range or not on the allowed list, with the field named. |
| Depends on | StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-DLR01-001-S02. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.ts` |
| OWASP | A03 · AC-SEC-DLR01-X-08 · It is refused with the field named |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-001-S02). The security test TC-DLR01-001-S02 of AC-SEC-DLR01-X-08 passes, and `@owasp A03 AC-SEC-DLR01-X-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-03 DealerDashboardTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/transformer/dealer-dashboard.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/dealer-dashboard.transformer.spec.ts`. |
| Classes and methods | DealerDashboardTransformer: toBody |
| What to do | **Call ResponseMapper, LogMasker, MaskedLogger** (LLD-EPIC-PLT-01) for control A02; do not rebuild it.<br>`toBody`: Build the answer from a fixed list of fields: counts, funnel steps and the customer name; no phone number, e-mail, vehicle or other personal data. ResponseMapper.map applies the same list; LogMasker.mask covers log lines. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-DLR01-001-S01. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-dashboard.transformer.ts` |
| OWASP | A02 · AC-SEC-DLR01-X-06 · It carries no phone number, e-mail, vehicle or other personal data beyond the customer name; the same holds in logs |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-001-S01). The security test TC-DLR01-001-S01 of AC-SEC-DLR01-X-06 passes, and `@owasp A02 AC-SEC-DLR01-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-04 DealerDashboardQuery

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/dealer-dashboard-query.service.ts` (new). Test file: `libs/reports/src/services/dealer-dashboard-query.service.spec.ts`. |
| Classes and methods | DealerDashboardQuery: read |
| What to do | `read`:<br>1. Dealer and tenant from DealerScope.requireDealer (slice 9).<br>2. ReportPeriodPolicy.parse(from, to): both days included, inside the allowed list and range, else a 422 naming the field.<br>3. DealerParticipationReaderPort.counts and funnel for this dealer and period (customers counted for the dealer of first entry, P-2).<br>4. FunnelPolicy.assertNotLarger: a step is never larger than the one before.<br>5. latestCustomerNames: the name only, whatever the size of the dealer (P-3).<br>6. DealerConsoleAudit.record('dashboard read').<br>7. Return the figures with the period used. |
| Depends on | DealerScope.requireDealer (ST-DLR01-009-BE-01); ReportPeriodPolicy.parse (ST-DLR01-001-BE-05); DealerParticipationReaderPort (ST-DLR01-001-BE-07); FunnelPolicy (ST-DLR01-001-BE-06); DealerConsoleAudit.record (ST-DLR01-010-BE-01) |
| Test first | Cases TC-DLR01-001-J01, TC-DLR01-001-J02, TC-DLR01-001-J03, TC-DLR01-001-J04, TC-DLR01-001-J05, TC-DLR01-001-J06, TC-DLR01-001-J07, TC-DLR01-001-J08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-dashboard-query.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-001-J01, TC-DLR01-001-J02, TC-DLR01-001-J03, TC-DLR01-001-J04, TC-DLR01-001-J05, TC-DLR01-001-J06, TC-DLR01-001-J07, TC-DLR01-001-J08). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-05 ReportPeriodPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/report-period.policy.ts` (new). Test file: `libs/reports/src/policies/report-period.policy.spec.ts`. |
| Classes and methods | ReportPeriodPolicy: parse |
| What to do | `parse`:<br>1. Accept period this_month, last_month or custom; for the first two work the first and last day from the shared day helper in the tenant's time zone.<br>2. For custom require from and to as dates, from not after to, and at most 366 days between them; both days are included (the last day counts to 23:59:59).<br>3. Return the first and last day; any other value is refused 422 naming the field (period, from or to) and nothing is counted. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-001. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/report-period.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-06 FunnelPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/funnel.policy.ts` (new). Test file: `libs/reports/src/policies/funnel.policy.spec.ts`. |
| Classes and methods | FunnelPolicy: steps, assertNotLarger |
| What to do | `steps`:<br>1. Return the four steps in order: Signed in, Awareness, Education, Assessment.<br>2. Attach the count of customers who reached each step; a step with no customers is 0, not missing.<br>`assertNotLarger`:<br>1. Walk the steps in order and compare each with the one before it.<br>2. When a step is larger than the previous one, throw a defect error and write a security-log entry: the counting is wrong and the dashboard must not show it. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-001. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/funnel.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-07 DealerParticipationReaderPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/dealer-participation-reader.port.ts` (new). Test file: `libs/reports/src/ports/dealer-participation-reader.port.spec.ts`. |
| Classes and methods | DealerParticipationReaderPort: counts, funnel, latestCustomerNames |
| What to do | Input: tenant, dealer and the first and last day. Answer: sign-ins, modules started and modules completed for customers whose dealer of first entry is this dealer (P-2).<br>`counts`: Input: tenant, dealer and period. Answer: the number of customers that reached Signed in, Awareness, Education and Assessment, counted by the same rules as the tenant reports.<br>`funnel`: Input: tenant, dealer, period and a count. Answer: the latest customers by first name and last name only, newest first, at most the count (suggested 10); no phone number, e-mail or id. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-001. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-participation-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-08 InMemoryDealerParticipationReader

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/ports/dealer-participation-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/dealer-participation-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryDealerParticipationReader: seed, counts, funnel, latestCustomerNames |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`counts`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`funnel`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`latestCustomerNames`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-001. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-participation-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-001-BE-09 DealerDashboardSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-dashboard.spec.ts` (new). Test file: `tests/api/dealer-dashboard.spec.spec.ts`. |
| Classes and methods | DealerDashboardSpec: assertNoPersonalDataBeyondName, assertPeriodRefused, assertFunnelNeverGrows |
| What to do | `assertNoPersonalDataBeyondName`:<br>1. Seed customers with name, phone and e-mail; read the dashboard.<br>2. Expect the recent-activity list to hold the name only; no phone, e-mail, customer id or dealer of entry.<br>`assertPeriodRefused`:<br>1. Call with from after to, with a span of 367 days and with a value that is not a date.<br>2. Expect 422 naming the field each time and no count made (the reader stand-in records no call).<br>`assertFunnelNeverGrows`:<br>1. Seed 120 signed in, 70 Awareness, 40 Education, 25 Assessment (the sample of the story).<br>2. Expect each step at most the one before; feed a wrong seed and expect FunnelPolicy to refuse. |
| Depends on | FunnelPolicy (ST-DLR01-001-BE-06) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-001. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-dashboard.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-001-BE-01 | AC-US-DLR01-001-01, AC-US-DLR01-001-02, AC-US-DLR01-001-03, AC-US-DLR01-001-04, AC-US-DLR01-001-05, {blue}AC-US-DLR01-001-06, {blue}AC-US-DLR01-001-07, AC-US-DLR01-001-08 | TC-DLR01-001-P01, TC-DLR01-001-P02, TC-DLR01-001-P03, TC-DLR01-001-P04, TC-DLR01-001-P05, TC-DLR01-001-P06, TC-DLR01-001-P07, TC-DLR01-001-P08, TC-DLR01-001-C01 | `apps/admin-api/src/controllers/dealer-console/dealer-dashboard.controller.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-02 | AC-US-DLR01-001-10 | TC-DLR01-001-S02 | `apps/admin-api/src/dtos/dealer-console/dashboard-query.dto.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-03 | AC-US-DLR01-001-09 | TC-DLR01-001-S01 | `apps/admin-api/src/transformer/dealer-dashboard.transformer.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-04 | AC-US-DLR01-001-01, AC-US-DLR01-001-02, AC-US-DLR01-001-03, AC-US-DLR01-001-04, AC-US-DLR01-001-05, {blue}AC-US-DLR01-001-06, {blue}AC-US-DLR01-001-07, AC-US-DLR01-001-08 | TC-DLR01-001-J01, TC-DLR01-001-J02, TC-DLR01-001-J03, TC-DLR01-001-J04, TC-DLR01-001-J05, TC-DLR01-001-J06, TC-DLR01-001-J07, TC-DLR01-001-J08 | `libs/reports/src/services/dealer-dashboard-query.service.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-05 | - | - | `libs/reports/src/policies/report-period.policy.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-06 | - | - | `libs/reports/src/policies/funnel.policy.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-07 | - | - | `libs/reports/src/ports/dealer-participation-reader.port.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-08 | - | - | `libs/reports/src/ports/dealer-participation-reader.fakes.ts` | section 6, slice 1 |
| ST-DLR01-001-BE-09 | - | - | `tests/api/dealer-dashboard.spec.ts` | section 6, slice 1 |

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
| TBD-DLR01-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
