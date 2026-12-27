# Sub-tasks · US-DLR01-002 Dealer Administrator tracks the dealer's coupons

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-DLR01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-DLR01-002 Dealer Administrator tracks the dealer's coupons |
| Epic | EPIC-DLR-01 (Dealer dashboard and performance (dealer console)) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 10 (3 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-DLR01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| {blue}AC-US-DLR01-002-01{/blue} | AC-DLR01-X-11 | {blue}Given a Dealer Administrator, when they list the dealer's coupons, then each row shows coupon name, customer, value and state Issued, Redeemed, Valid or Expired, and the answer carries the totals count and value per state.{/blue} | TC-DLR01-002-J01 | TC-DLR01-002-P01 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-02 | AC-DLR01-X-12 | Given 38 coupons issued, 14 redeemed, 20 waiting and 4 expired (sample), when the totals are read, then they add up to the number of rows listed and each row is in exactly one state. | TC-DLR01-002-J02 | TC-DLR01-002-P02 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-03 | AC-DLR01-X-13 | Given a coupon past its expiry date that was not redeemed, when the list is read, then its state is Expired and it is not counted as Valid. | TC-DLR01-002-J03 | TC-DLR01-002-P03 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| {blue}AC-US-DLR01-002-04{/blue} | AC-DLR01-X-14 | {blue}Given the tenant owns some coupons and dealer D1 owns others, when D1 lists coupons, then it sees the coupons held by its own customers and redemptions made at D1, and not coupons or redemptions of other dealers.{/blue} | TC-DLR01-002-J04 | TC-DLR01-002-P04 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-05 | AC-DLR01-X-15 | Given a filter by state or period, when it is sent, then only matching rows and totals are returned; a filter or sort name not on the allowed list is refused. | TC-DLR01-002-J05 | TC-DLR01-002-P05 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-06 | AC-DLR01-X-16 | Given a Redeemed coupon, when its row is read, then it shows the redemption date and the name of the staff member who made it. | TC-DLR01-002-J06 | TC-DLR01-002-P06 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-07 | AC-DLR01-X-17 | Given a Valid or Expired coupon, when its row is read, then the redemption date and staff member are empty. | TC-DLR01-002-J07 | TC-DLR01-002-P07 | ST-DLR01-002-BE-01, ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-08 | AC-SEC-DLR01-X-01 | Given a caller without a Dealer Administrator or Dealer Staff role, when they call a dealer-console route, then it is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula. | TC-DLR01-002-S01 (security) | - | ST-DLR01-002-BE-01 |
| AC-US-DLR01-002-09 | AC-SEC-DLR01-X-03 | Given a Dealer Administrator, when they ask for a list or total, then the dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing. | TC-DLR01-002-S02 (security) | - | ST-DLR01-002-BE-04 |
| AC-US-DLR01-002-10 | AC-SEC-DLR01-X-09 | Given a request for more rows than the page limit, when it is sent, then it is refused or limited with a clear message. | TC-DLR01-002-S03 (security) | - | ST-DLR01-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-DLR01-02 | TC-DLR01-002-C02 | ST-DLR01-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-DLR01-002-BE-04 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-DLR01-002-BE-01 |
| RlsSession | ST-PLT01-001-BE-11 | ST-DLR01-002-BE-04 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-DLR01-002-BE-01 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-DLR01-002-BE-06 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-DLR01-002-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerScope | ST-DLR01-009-BE-01 | ST-DLR01-002-BE-04 |
| DealerConsoleAudit | ST-DLR01-010-BE-01 | ST-DLR01-002-BE-04 |
| DealerConsoleLimiter | ST-DLR01-010-BE-03 | ST-DLR01-002-BE-04 |
| DealerConsoleLimits | ST-DLR01-010-BE-04 | ST-DLR01-002-BE-02 |

## 4. Work order (test first)

Start with card ST-DLR01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-DLR01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-DLR01-002-BE-07 | supporting unit test | DealerCouponSourcePort: listForDealer, redemptionOf |
| 2 | ST-DLR01-002-BE-09 | supporting unit test | StaffNameReaderPort: namesOf |
| 3 | ST-DLR01-002-BE-08 | supporting unit test | InMemoryDealerCouponSource: seed, listForDealer, redemptionOf |
| 4 | ST-DLR01-002-BE-10 | supporting unit test | InMemoryStaffNameReader: seed, namesOf |
| 5 | ST-DLR01-002-BE-05 | supporting unit test | CouponStateTotals: group, issuedTotal |
| 6 | ST-DLR01-002-BE-04 | TC-DLR01-002-J01, TC-DLR01-002-J02, TC-DLR01-002-J03, TC-DLR01-002-J04, TC-DLR01-002-J05, TC-DLR01-002-J06, TC-DLR01-002-J07, TC-DLR01-002-S02 | DealerCouponReport: list, totals |
| 7 | ST-DLR01-002-BE-06 | supporting unit test | DealerCouponLists: names |
| 8 | ST-DLR01-002-BE-02 | supporting unit test | CouponReportQueryDto: rules |
| 9 | ST-DLR01-002-BE-03 | supporting unit test | DealerCouponReportTransformer: toBody |
| 10 | ST-DLR01-002-BE-01 | TC-DLR01-002-P01, TC-DLR01-002-P02, TC-DLR01-002-P03, TC-DLR01-002-P04, TC-DLR01-002-P05, TC-DLR01-002-P06, TC-DLR01-002-P07, TC-DLR01-002-S01, TC-DLR01-002-S03, TC-DLR01-002-C02 | DealerCouponController: list |
| 11 | ST-DLR01-002-BE-11 | supporting unit test | DealerCouponReportSpec: assertOwnDealerOnly, assertTotalsAddUp, assertPageLimit, assertStaffRefused |

## 5. The sub-tasks

### ST-DLR01-002-BE-01 DealerCouponController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/dealer-console/dealer-coupon.controller.ts` (new). Test file: `apps/admin-api/src/controllers/dealer-console/dealer-coupon.controller.spec.ts`. |
| Classes and methods | DealerCouponController: list |
| What to do | **Call RequirePermission, RouteGuard, AuditWriter** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`: RouteGuard refuses a caller who is not a Dealer Administrator (Dealer Staff cannot read the coupon list, the score or the formula) and writes the security-log entry. Validate CouponReportQueryDto; call DealerCouponReport.list; shape through DealerCouponReportTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RequirePermission.forRoute (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); DealerCouponReport.list (ST-DLR01-002-BE-04); CouponReportQueryDto (ST-DLR01-002-BE-02); DealerCouponReportTransformer (ST-DLR01-002-BE-03) |
| Test first | Cases TC-DLR01-002-C02, TC-DLR01-002-P01, TC-DLR01-002-P02, TC-DLR01-002-P03, TC-DLR01-002-P04, TC-DLR01-002-P05, TC-DLR01-002-P06, TC-DLR01-002-P07, TC-DLR01-002-S01, TC-DLR01-002-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-coupon.controller.ts` |
| OWASP | A01, A04 · AC-SEC-DLR01-X-01; AC-SEC-DLR01-X-09 · It is refused and a security-log entry is written; Dealer Staff cannot read the coupon list, score or formula; It is refused or limited with a clear message |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-002-C02, TC-DLR01-002-P01, TC-DLR01-002-P02, TC-DLR01-002-P03, TC-DLR01-002-P04, TC-DLR01-002-P05, TC-DLR01-002-P06, TC-DLR01-002-P07, TC-DLR01-002-S01, TC-DLR01-002-S03). The security test TC-DLR01-002-S01 of AC-SEC-DLR01-X-01 passes, and `@owasp A01 AC-SEC-DLR01-X-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-DLR01-002-S03 of AC-SEC-DLR01-X-09 passes, and `@owasp A04 AC-SEC-DLR01-X-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-02 CouponReportQueryDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.spec.ts`. |
| Classes and methods | CouponReportQueryDto: rules |
| What to do | `rules`:<br>1. state: issued, valid, redeemed or expired; dates from and to: dates, from not after to; sort: names from DealerCouponLists only.<br>2. page and pageSize: whole numbers, pageSize at most DealerConsoleLimits.maxPageSize (larger is refused, not cut).<br>3. No dealer id field: the dealer comes from the session. Unknown fields are refused by StrictValidationPipe. |
| Depends on | DealerCouponLists (ST-DLR01-002-BE-06); DealerConsoleLimits.maxPageSize (ST-DLR01-010-BE-04); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-03 DealerCouponReportTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/dealer-coupon-report.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/dealer-coupon-report.transformer.spec.ts`. |
| Classes and methods | DealerCouponReportTransformer: toBody |
| What to do | `toBody`:<br>1. Return the rows (coupon name, customer first name, value, state; for a redeemed row the redemption date and the staff member's name) and the totals per state (count and value).<br>2. A tenant coupon redeemed at another dealer is shown as 'Redeemed elsewhere' without that dealer's name; the coupon code and the phone number are never returned. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-coupon-report.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-04 DealerCouponReport

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/reports/src/services/dealer-coupon-report.service.ts` (new). Test file: `libs/reports/src/services/dealer-coupon-report.service.spec.ts`. |
| Classes and methods | DealerCouponReport: list, totals |
| What to do | **Call BaseModel, RlsSession** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`list`:<br>1. DealerScope.scopeFor gives the dealer condition; DealerConsoleLimiter.assertPage(page size) refuses more rows than the page limit.<br>2. DealerCouponSourcePort.listForDealer(dealer, filters): the dealer filter is applied in the data layer on every query, including counts and totals (BaseModel.forTenant with the unit condition; RlsSession.bind is the second lock, so a direct call without the filter returns nothing).<br>3. Expired is worked out from the date on every read (as the rewards epic does).<br>4. CouponStateTotals.group: each row is in exactly one state; Issued is shown as the total of Valid, Redeemed and Expired (the epic's sample adds to 38; P-1).<br>5. For redeemed rows add the date and the staff member's name (StaffNameReaderPort.namesOf).<br>6. DealerConsoleAudit.record('coupon list read').<br>`totals`:<br>1. Group the rows of the dealer by state through CouponStateTotals.group; add count and value per state.<br>2. Work Issued as the total of Valid, Redeemed and Expired through CouponStateTotals.issuedTotal (Issued is not a state of its own).<br>3. Check that the totals add up to the rows listed; if not, fail rather than show wrong totals. |
| Depends on | DealerScope.scopeFor (ST-DLR01-009-BE-01); DealerCouponSourcePort.listForDealer (ST-DLR01-002-BE-07); CouponStateTotals.group (ST-DLR01-002-BE-05); StaffNameReaderPort.namesOf (ST-DLR01-002-BE-09); DealerConsoleAudit.record (ST-DLR01-010-BE-01); DealerConsoleLimiter.assertPage (ST-DLR01-010-BE-03); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); RlsSession.bind (LLD-EPIC-PLT-01, ST-PLT01-001-BE-11) |
| Test first | Cases TC-DLR01-002-J01, TC-DLR01-002-J02, TC-DLR01-002-J03, TC-DLR01-002-J04, TC-DLR01-002-J05, TC-DLR01-002-J06, TC-DLR01-002-J07, TC-DLR01-002-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-coupon-report.service.ts` |
| OWASP | A01 · AC-SEC-DLR01-X-03 · The dealer filter is applied in the data layer on every query, including counts and totals; a direct call without the filter returns nothing |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-DLR01-002-J01, TC-DLR01-002-J02, TC-DLR01-002-J03, TC-DLR01-002-J04, TC-DLR01-002-J05, TC-DLR01-002-J06, TC-DLR01-002-J07, TC-DLR01-002-S02). The security test TC-DLR01-002-S02 of AC-SEC-DLR01-X-03 passes, and `@owasp A01 AC-SEC-DLR01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-05 CouponStateTotals

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/policies/coupon-state-totals.policy.ts` (new). Test file: `libs/reports/src/policies/coupon-state-totals.policy.spec.ts`. |
| Classes and methods | CouponStateTotals: group, issuedTotal |
| What to do | `group`:<br>1. Put each row in exactly one state: Redeemed when it has a redemption at this dealer, Expired when not redeemed and the expiry date has passed, else Valid.<br>2. Add count and value per state and return the three groups.<br>`issuedTotal`: Return the sum of the three states (count and value); this is the 'Issued' figure shown. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/coupon-state-totals.policy.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-06 DealerCouponLists

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/constants/dealer-coupon-lists.ts` (new). Test file: `libs/reports/src/constants/dealer-coupon-lists.spec.ts`. |
| Classes and methods | DealerCouponLists: names |
| What to do | `names`:<br>1. Sort names: issuedAt, expiresAt, state, value; filter names: state, from, to (suggested list).<br>2. Export them as the arrays SortFilterWhitelist checks against. |
| Depends on | SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/constants/dealer-coupon-lists.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-07 DealerCouponSourcePort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/dealer-coupon-source.port.ts` (new). Test file: `libs/reports/src/ports/dealer-coupon-source.port.spec.ts`. |
| Classes and methods | DealerCouponSourcePort: listForDealer, redemptionOf |
| What to do | 1. Input: tenant, dealer, filter and page. Answer: rows of coupon name, customer first name, value, state, expiry and owner; implemented on CouponRepository.listForDealer of EPIC-RWD-01.<br>2. Reads only; this epic writes nothing to the rewards records.<br>`listForDealer`: Input: coupon ids. Answer: for each redeemed coupon the redemption time, the dealer and the staff member; nothing for the others. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-coupon-source.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-08 InMemoryDealerCouponSource

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/dealer-coupon-source.fakes.ts` (new). Test file: `libs/reports/src/ports/dealer-coupon-source.fakes.spec.ts`. |
| Classes and methods | InMemoryDealerCouponSource: seed, listForDealer, redemptionOf |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`listForDealer`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`redemptionOf`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-coupon-source.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-09 StaffNameReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/reports/src/ports/staff-name-reader.port.ts` (new). Test file: `libs/reports/src/ports/staff-name-reader.port.spec.ts`. |
| Classes and methods | StaffNameReaderPort: namesOf |
| What to do | 1. Input: staff ids of one dealer. Answer: first and last name for each; an unknown id returns nothing.<br>2. Used only for the redeemed rows; no phone or e-mail is part of the answer. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/staff-name-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-10 InMemoryStaffNameReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/reports/src/ports/staff-name-reader.fakes.ts` (new). Test file: `libs/reports/src/ports/staff-name-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryStaffNameReader: seed, namesOf |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`namesOf`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/staff-name-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-DLR01-002-BE-11 DealerCouponReportSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/dealer-coupon-report.spec.ts` (new). Test file: `tests/api/dealer-coupon-report.spec.spec.ts`. |
| Classes and methods | DealerCouponReportSpec: assertOwnDealerOnly, assertTotalsAddUp, assertPageLimit, assertStaffRefused |
| What to do | `assertOwnDealerOnly`:<br>1. Seed coupons of dealer D1 and D2 and a tenant coupon redeemed at D2; read the list as the Administrator of D1.<br>2. Expect only D1's customers and D1's redemptions; the D2 redemption shows as 'Redeemed elsewhere' with no dealer name.<br>`assertTotalsAddUp`:<br>1. Read the list with every state present.<br>2. Expect the sum of the states equal to the rows listed and Issued equal to Valid plus Redeemed plus Expired.<br>`assertPageLimit`:<br>1. Ask for a page size above the limit.<br>2. Expect 422 (or the limit applied, as the limiter is set) and no more rows than the limit.<br>`assertStaffRefused`:<br>1. Call the list as Dealer Staff, Content Owner and with no session.<br>2. Expect a refusal on each and one security-log entry. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-DLR01-002. |
| Pseudo-code | `docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-coupon-report.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-DLR01-002-BE-01 | {blue}AC-US-DLR01-002-01, AC-US-DLR01-002-02, AC-US-DLR01-002-03, {blue}AC-US-DLR01-002-04, AC-US-DLR01-002-05, AC-US-DLR01-002-06, AC-US-DLR01-002-07, AC-US-DLR01-002-08, AC-US-DLR01-002-10 | TC-DLR01-002-P01, TC-DLR01-002-P02, TC-DLR01-002-P03, TC-DLR01-002-P04, TC-DLR01-002-P05, TC-DLR01-002-P06, TC-DLR01-002-P07, TC-DLR01-002-S01, TC-DLR01-002-S03, TC-DLR01-002-C02 | `apps/admin-api/src/controllers/dealer-console/dealer-coupon.controller.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-02 | - | - | `apps/admin-api/src/dtos/dealer-console/coupon-report-query.dto.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-03 | - | - | `apps/admin-api/src/transformer/dealer-coupon-report.transformer.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-04 | {blue}AC-US-DLR01-002-01, AC-US-DLR01-002-02, AC-US-DLR01-002-03, {blue}AC-US-DLR01-002-04, AC-US-DLR01-002-05, AC-US-DLR01-002-06, AC-US-DLR01-002-07, AC-US-DLR01-002-09 | TC-DLR01-002-J01, TC-DLR01-002-J02, TC-DLR01-002-J03, TC-DLR01-002-J04, TC-DLR01-002-J05, TC-DLR01-002-J06, TC-DLR01-002-J07, TC-DLR01-002-S02 | `libs/reports/src/services/dealer-coupon-report.service.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-05 | - | - | `libs/reports/src/policies/coupon-state-totals.policy.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-06 | - | - | `libs/reports/src/constants/dealer-coupon-lists.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-07 | - | - | `libs/reports/src/ports/dealer-coupon-source.port.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-08 | - | - | `libs/reports/src/ports/dealer-coupon-source.fakes.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-09 | - | - | `libs/reports/src/ports/staff-name-reader.port.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-10 | - | - | `libs/reports/src/ports/staff-name-reader.fakes.ts` | section 6, slice 2 |
| ST-DLR01-002-BE-11 | - | - | `tests/api/dealer-coupon-report.spec.ts` | section 6, slice 2 |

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
| TBD-DLR01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md, the story and the pseudo-code. |
