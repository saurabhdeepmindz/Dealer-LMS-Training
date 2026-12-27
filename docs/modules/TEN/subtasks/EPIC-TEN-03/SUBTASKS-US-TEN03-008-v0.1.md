# Sub-tasks · US-TEN03-008 Tenant administrator sees how the programme is going (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-008 Tenant administrator sees how the programme is going (phase 2) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 5 (0 security) |
| Contracts | API-RES-01 |
| Items decided later (TBD) | TBD-TEN03-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-008-01 | AC-TEN03-26-08 | Given the dashboard page, when it shows the Assistant answers bar, then it shows the share answered from approved content, answered by the language model and not answered, with a link to the unanswered questions and a link to Assistant settings. | TC-TEN03-008-J01 | TC-TEN03-008-E01 | ST-TEN03-008-FE-03 |
| AC-US-TEN03-008-02 | AC-TEN03-26-09 | Given the dashboard page, when it loads, then it shows five tiles, the Period dropdown, the Progress by dealer table with an All dealers button, and the Assistant answers bar. | TC-TEN03-008-J02 | TC-TEN03-008-E02 | ST-TEN03-008-FE-03 |
| AC-US-TEN03-008-03 | AC-TEN03-26-10 | Given the Registered tile or the Certificates issued tile is chosen, when it is pressed, then the Customers and progress list (TEN-36) or the Certificates register (TEN-37) opens. | TC-TEN03-008-J03 | TC-TEN03-008-E03 | ST-TEN03-008-FE-03 |
| AC-US-TEN03-008-04 | AC-TEN03-26-12 | Given the no-data state, when the page shows it, then it reads 'No data yet', explains that figures appear when the first customer registers through a dealer QR code, and offers Go to Dealers and QR codes. | TC-TEN03-008-J04 | TC-TEN03-008-E04 | ST-TEN03-008-FE-03 |
| AC-US-TEN03-008-05 | AC-TEN03-26-13 | Given the dashboard answer has not arrived, when the page waits, then it shows grey placeholders in place of the five tiles and the table, and the Period dropdown stays usable. | TC-TEN03-008-J05 | TC-TEN03-008-E05 | ST-TEN03-008-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-01 | TC-TEN03-008-C01 | ST-TEN03-008-FE-03 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN03-008-FE-03:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-26-main | TEN-26 Dashboard (main) | HF-TEN-26-dashboard-programme-progress.html |
| UX-TEN-26-no-data-yet | TEN-26-nodata Dashboard, no data yet | HF-TEN-26-dashboard-programme-progress.html#no-data-yet |
| UX-TEN-26-loading | TEN-26-loading Dashboard, loading | HF-TEN-26-dashboard-programme-progress.html#loading |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN03-008-FE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DashboardFields | ST-TEN03-001-BE-01 | ST-TEN03-008-FE-04 |

## 4. Work order (test first)

Start with card ST-TEN03-008-FE-03: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-008-FE-03 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-008-FE-02 | supporting unit test | AddressMap: results, resultsCustomers, resultsCertificates |
| 2 | ST-TEN03-008-FE-11 | supporting unit test | DashboardConstants: (constants) |
| 3 | ST-TEN03-008-FE-10 | supporting unit test | DashboardService: read |
| 4 | ST-TEN03-008-FE-09 | supporting unit test | useDashboard: query |
| 5 | ST-TEN03-008-FE-03 | TC-TEN03-008-E01, TC-TEN03-008-J01, TC-TEN03-008-E02, TC-TEN03-008-J02, TC-TEN03-008-E03, TC-TEN03-008-J03, TC-TEN03-008-E04, TC-TEN03-008-J04, TC-TEN03-008-E05, TC-TEN03-008-J05, TC-TEN03-008-C01 | DashboardPage: render |
| 6 | ST-TEN03-008-FE-04 | supporting unit test | PeriodSelect: render |
| 7 | ST-TEN03-008-FE-05 | supporting unit test | FigureCards: render |
| 8 | ST-TEN03-008-FE-06 | supporting unit test | DealerProgressTable: render |
| 9 | ST-TEN03-008-FE-07 | supporting unit test | GroupComparisonCard: render |
| 10 | ST-TEN03-008-FE-08 | supporting unit test | AssistantAnswersCard: render |
| 11 | ST-TEN03-008-FE-01 | supporting unit test | DashboardRoute: render |

## 5. The sub-tasks

### ST-TEN03-008-FE-01 DashboardRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/results/page.tsx` (new). |
| Classes and methods | DashboardRoute: render |
| What to do | `render`: Return DashboardPage; no logic and no data call here. The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD. |
| Depends on | DashboardPage (ST-TEN03-008-FE-03) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/app/(console)/results/page.tsx` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks the whole screen; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-02 AddressMap (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: results, resultsCustomers, resultsCertificates |
| What to do | `results`: Return /results; every link to the page is built from this value.<br>`resultsCustomers`: Return /results/customers.<br>`resultsCertificates`: Return /results/certificates. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-26-dashboard-programme-progress.html; UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-03 DashboardPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/dashboard/components/DashboardPage/` (new). Test file: `frontend/src/features/dashboard/components/DashboardPage/.test.ts`. |
| Classes and methods | DashboardPage: render |
| What to do | `render`: Read the period from the address (default programme to date); call useDashboard; show the cards, the dealer table and the assistant card; no figure is calculated on the page; show loading and no-data states; show the refusal errors of API-RES-01 (StateMessage)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useDashboard (ST-TEN03-008-FE-09); FigureCards (ST-TEN03-008-FE-05); DealerProgressTable (ST-TEN03-008-FE-06); DashboardService.read (ST-TEN03-008-FE-10) |
| Test first | Cases TC-TEN03-008-C01, TC-TEN03-008-E01, TC-TEN03-008-E02, TC-TEN03-008-E03, TC-TEN03-008-E04, TC-TEN03-008-E05, TC-TEN03-008-J01, TC-TEN03-008-J02, TC-TEN03-008-J03, TC-TEN03-008-J04, TC-TEN03-008-J05. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/DashboardPage/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks the whole screen; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-008-C01, TC-TEN03-008-E01, TC-TEN03-008-E02, TC-TEN03-008-E03, TC-TEN03-008-E04, TC-TEN03-008-E05, TC-TEN03-008-J01, TC-TEN03-008-J02, TC-TEN03-008-J03, TC-TEN03-008-J04, TC-TEN03-008-J05). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-04 PeriodSelect (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/components/PeriodSelect/` (new). Test file: `frontend/src/features/dashboard/components/PeriodSelect/.test.ts`. |
| Classes and methods | PeriodSelect: render |
| What to do | `render`:<br>1. Offer the four periods of DashboardFields.periods; a change updates the address and so calls the dashboard again.<br>2. The default is programme to date. |
| Depends on | DashboardFields.periods (ST-TEN03-001-BE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/PeriodSelect/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks Period filter; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-05 FigureCards (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/components/FigureCards/` (new). Test file: `frontend/src/features/dashboard/components/FigureCards/.test.ts`. |
| Classes and methods | FigureCards: render |
| What to do | `render`: Show each figure as sent; a tenant with no data shows zeros and a hint (state: no data yet); while loading show skeleton cards. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/FigureCards/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks The opening figures (registered, learning now, completed, certificates, pass rate, average score); No data and loading blocks; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-06 DealerProgressTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/components/DealerProgressTable/` (new). Test file: `frontend/src/features/dashboard/components/DealerProgressTable/.test.ts`. |
| Classes and methods | DealerProgressTable: render |
| What to do | `render`: Dealer names through OutputEncoder.render; a row opens the dealer view by changing the filter (dealer query) |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/DealerProgressTable/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks Progress by dealer; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-07 GroupComparisonCard (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/components/GroupComparisonCard/` (new). Test file: `frontend/src/features/dashboard/components/GroupComparisonCard/.test.ts`. |
| Classes and methods | GroupComparisonCard: render |
| What to do | `render`: Show the figures of each group from the server answer; no figure is calculated on the page. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/GroupComparisonCard/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks Pilot against control; UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-08 AssistantAnswersCard (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/components/AssistantAnswersCard/` (new). Test file: `frontend/src/features/dashboard/components/AssistantAnswersCard/.test.ts`. |
| Classes and methods | AssistantAnswersCard: render |
| What to do | `render`:<br>1. Show approved, language model and not answered shares as sent by the server; calculate nothing here.<br>2. Link to the unanswered questions page of EPIC-CNT-03 using its address from AddressMap. |
| Depends on | AddressMap (ST-TEN03-008-FE-02) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/components/AssistantAnswersCard/` |
| HF reference | HF-TEN-26-dashboard-programme-progress.html; states main, no-data-yet, loading; blocks Assistant answers (approved, language model, not answered; link to unanswered questions of EPIC-CNT-03); UX cases UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-09 useDashboard (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/hooks/useDashboard.ts` (new). Test file: `frontend/src/features/dashboard/hooks/useDashboard.test.ts`. |
| Classes and methods | useDashboard: query |
| What to do | `query`: Call DashboardService.read with the period and filters from the address; key = dashboard plus the filters; return figures, dealer rows, group comparison and assistant shares. |
| Depends on | DashboardService.read (ST-TEN03-008-FE-10) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/hooks/useDashboard.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-26-dashboard-programme-progress.html; UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-10 DashboardService (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/services/dashboard.service.ts` (new). Test file: `frontend/src/features/dashboard/services/dashboard.service.test.ts`. |
| Classes and methods | DashboardService: read |
| What to do | `read`: GET the dashboard route (API-RES-01) with the period through the shared api client; return typed figures. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/services/dashboard.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-26-dashboard-programme-progress.html; UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-008-FE-11 DashboardConstants (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dashboard/constants/dashboard.constants.ts` (new). Test file: `frontend/src/features/dashboard/constants/dashboard.constants.test.ts`. |
| Classes and methods | DashboardConstants: (constants) |
| What to do | 1. LLD says: (constants)<br>2. Per the LLD slice 8: (constants) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN03-008. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/frontend/src/features/dashboard/constants/dashboard.constants.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-26-dashboard-programme-progress.html; UX-TEN-26-main, UX-TEN-26-no-data-yet, UX-TEN-26-loading) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-008-FE-01 | - | - | `frontend/src/app/(console)/results/page.tsx` | section 6, slice 8 |
| ST-TEN03-008-FE-02 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 8 |
| ST-TEN03-008-FE-03 | AC-US-TEN03-008-01, AC-US-TEN03-008-02, AC-US-TEN03-008-03, AC-US-TEN03-008-04, AC-US-TEN03-008-05 | TC-TEN03-008-E01, TC-TEN03-008-J01, TC-TEN03-008-E02, TC-TEN03-008-J02, TC-TEN03-008-E03, TC-TEN03-008-J03, TC-TEN03-008-E04, TC-TEN03-008-J04, TC-TEN03-008-E05, TC-TEN03-008-J05, TC-TEN03-008-C01 | `frontend/src/features/dashboard/components/DashboardPage/` | section 6, slice 8 |
| ST-TEN03-008-FE-04 | - | - | `frontend/src/features/dashboard/components/PeriodSelect/` | section 6, slice 8 |
| ST-TEN03-008-FE-05 | - | - | `frontend/src/features/dashboard/components/FigureCards/` | section 6, slice 8 |
| ST-TEN03-008-FE-06 | - | - | `frontend/src/features/dashboard/components/DealerProgressTable/` | section 6, slice 8 |
| ST-TEN03-008-FE-07 | - | - | `frontend/src/features/dashboard/components/GroupComparisonCard/` | section 6, slice 8 |
| ST-TEN03-008-FE-08 | - | - | `frontend/src/features/dashboard/components/AssistantAnswersCard/` | section 6, slice 8 |
| ST-TEN03-008-FE-09 | - | - | `frontend/src/features/dashboard/hooks/useDashboard.ts` | section 6, slice 8 |
| ST-TEN03-008-FE-10 | - | - | `frontend/src/features/dashboard/services/dashboard.service.ts` | section 6, slice 8 |
| ST-TEN03-008-FE-11 | - | - | `frontend/src/features/dashboard/constants/dashboard.constants.ts` | section 6, slice 8 |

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
| TBD-TEN03-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
