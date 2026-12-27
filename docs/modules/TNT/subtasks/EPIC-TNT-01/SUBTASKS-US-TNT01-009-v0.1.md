# Sub-tasks · US-TNT01-009 Platform administrator sees all tenants and suspends or reactivates one (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-009 Platform administrator sees all tenants and suspends or reactivates one (phase 2) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 6 (0 security) |
| Contracts | API-PLT-01, API-PLT-04, API-PLT-05 |
| Items decided later (TBD) | TBD-TNT01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-009-01 | AC-TNT01-42-02 | Given the Tenants page, when it opens, then it shows the table with a search box, a state filter, the button Create a tenant, and for each row the state badge and the actions Open, Models, Limits and Suspend or Reactivate. | TC-TNT01-009-J01 | TC-TNT01-009-E01 | ST-TNT01-009-FE-01 |
| AC-US-TNT01-009-02 | AC-TNT01-42-04 | Given a tenant name in the table, when the person selects it, then the tenant page (PLT-44) opens. | TC-TNT01-009-J02 | TC-TNT01-009-E02 | ST-TNT01-009-FE-01 |
| AC-US-TNT01-009-03 | AC-TNT01-42-05 | Given no tenant exists, when the page opens, then it shows an empty-state message and the button Create a tenant. | TC-TNT01-009-J03 | TC-TNT01-009-E03 | ST-TNT01-009-FE-01 |
| AC-US-TNT01-009-04 | AC-TNT01-42-06 | Given the list is being fetched, when the page waits, then it shows a loading state and no half-filled rows. | TC-TNT01-009-J04 | TC-TNT01-009-E04 | ST-TNT01-009-FE-01 |
| AC-US-TNT01-009-05 | AC-TNT01-42-07 | Given an Active tenant, when the person chooses Suspend, then the dialog 'Suspend <tenant>?' says that sign-in and API access stop at once, customers see 'programme paused', nothing is deleted and a reason is required, and the button Suspend stays off until a reason is typed. | TC-TNT01-009-J05 | TC-TNT01-009-E05 | ST-TNT01-009-FE-01 |
| AC-US-TNT01-009-06 | AC-TNT01-42-12 | Given a row menu, when the person looks for Offboard, then it is not offered on the list; the page says that offboarding is done on the tenant page. | TC-TNT01-009-J06 | TC-TNT01-009-E06 | ST-TNT01-009-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-01 | TC-TNT01-009-C01 | ST-TNT01-009-FE-01 |
| API-PLT-04 | TC-TNT01-009-C04 | ST-TNT01-009-FE-01 |
| API-PLT-05 | TC-TNT01-009-C05 | ST-TNT01-009-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT01-009-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-42-main | PLT-42 main view | HF-PLT-42-tenants.html |
| UX-PLT-42-no-tenants-yet | PLT-42 no tenants yet | HF-PLT-42-tenants.html#no-tenants-yet |
| UX-PLT-42-loading | PLT-42 loading | HF-PLT-42-tenants.html#loading |
| UX-PLT-42-suspend-dialog | PLT-42 suspend dialog | HF-PLT-42-tenants.html#suspend-dialog |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT01-009-FE-03, ST-TNT01-009-FE-04 |

## 4. Work order (test first)

Start with card ST-TNT01-009-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-009-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-009-FE-08 | supporting unit test | TenantsApi: list, create, read, suspend, reactivate, offboard |
| 2 | ST-TNT01-009-FE-05 | supporting unit test | useTenants: load |
| 3 | ST-TNT01-009-FE-06 | supporting unit test | useSuspendTenant: suspend |
| 4 | ST-TNT01-009-FE-07 | supporting unit test | useReactivateTenant: reactivate |
| 5 | ST-TNT01-009-FE-01 | TC-TNT01-009-E01, TC-TNT01-009-J01, TC-TNT01-009-E02, TC-TNT01-009-J02, TC-TNT01-009-E03, TC-TNT01-009-J03, TC-TNT01-009-E04, TC-TNT01-009-J04, TC-TNT01-009-E05, TC-TNT01-009-J05, TC-TNT01-009-E06, TC-TNT01-009-J06, TC-TNT01-009-C01, TC-TNT01-009-C04, TC-TNT01-009-C05 | TenantsListPage: render |
| 6 | ST-TNT01-009-FE-02 | supporting unit test | TenantSummaryTiles: render |
| 7 | ST-TNT01-009-FE-03 | supporting unit test | TenantsTable: render |
| 8 | ST-TNT01-009-FE-04 | supporting unit test | SuspendDialog: render, confirm |
| 9 | ST-TNT01-009-FE-09 | supporting unit test | TenantsListRoute: default export |

## 5. The sub-tasks

### ST-TNT01-009-FE-01 TenantsListPage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/TenantsListPage/TenantsListPage.tsx` (new). Test file: `frontend/src/features/platform/components/TenantsListPage/TenantsListPage.test.tsx`. |
| Classes and methods | TenantsListPage: render |
| What to do | `render`:<br>1. Draw the page head with Create a tenant, TenantSummaryTiles, the toolbar (search and state filter, sent to the server) and TenantsTable.<br>2. Data from useTenants; skeleton rows while loading; empty block when no tenant.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantSummaryTiles (ST-TNT01-009-FE-02); TenantsTable (ST-TNT01-009-FE-03) |
| Test first | Cases TC-TNT01-009-C01, TC-TNT01-009-C04, TC-TNT01-009-C05, TC-TNT01-009-E01, TC-TNT01-009-E02, TC-TNT01-009-E03, TC-TNT01-009-E04, TC-TNT01-009-E05, TC-TNT01-009-E06, TC-TNT01-009-J01, TC-TNT01-009-J02, TC-TNT01-009-J03, TC-TNT01-009-J04, TC-TNT01-009-J05, TC-TNT01-009-J06. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/TenantsListPage/TenantsListPage.tsx` |
| HF reference | HF-PLT-42-tenants.html; states main, no-tenants-yet, loading, suspend-dialog; blocks Page head with Create a tenant; Toolbar: search and state filter; UX cases UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-009-C01, TC-TNT01-009-C04, TC-TNT01-009-C05, TC-TNT01-009-E01, TC-TNT01-009-E02, TC-TNT01-009-E03, TC-TNT01-009-E04, TC-TNT01-009-E05, TC-TNT01-009-E06, TC-TNT01-009-J01, TC-TNT01-009-J02, TC-TNT01-009-J03, TC-TNT01-009-J04, TC-TNT01-009-J05, TC-TNT01-009-J06). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-02 TenantSummaryTiles

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/TenantSummaryTiles/TenantSummaryTiles.tsx` (new). Test file: `frontend/src/features/platform/components/TenantSummaryTiles/TenantSummaryTiles.test.tsx`. |
| Classes and methods | TenantSummaryTiles: render |
| What to do | `render`: Show the four numbers from the list answer as text; no calculation in the page. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/TenantSummaryTiles/TenantSummaryTiles.tsx` |
| HF reference | HF-PLT-42-tenants.html; states main, no-tenants-yet, loading, suspend-dialog; blocks Summary tiles (Active, Suspended, Offboarded, customers across tenants); UX cases UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-03 TenantsTable

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/components/TenantsTable/TenantsTable.tsx` (new). Test file: `frontend/src/features/platform/components/TenantsTable/TenantsTable.test.tsx`. |
| Classes and methods | TenantsTable: render |
| What to do | `render`:<br>1. Rows come from useTenants (server paged and searched, B19, F22).<br>2. Names are shown through OutputEncoder.<br>3. Row actions: Open, Models and Limits (links to PLT-45 and PLT-46 of EPIC-TNT-02), Suspend or Reactivate by state.<br>4. The empty state offers 'Create a tenant'. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); useTenants.load (ST-TNT01-009-FE-05) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/TenantsTable/TenantsTable.tsx` |
| HF reference | HF-PLT-42-tenants.html; states main, no-tenants-yet, loading, suspend-dialog; blocks Table with row actions; UX cases UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-04 SuspendDialog

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/SuspendDialog/SuspendDialog.tsx` (new). Test file: `frontend/src/features/platform/components/SuspendDialog/SuspendDialog.test.tsx`. |
| Classes and methods | SuspendDialog: render, confirm |
| What to do | `render`: Show the tenant name (OutputEncoder), the reason field and the two buttons; the reason length comes from the server answer.<br>`confirm`: A reason is required (length from the server answer); useSuspendTenant with a new Idempotency-Key; the button is disabled while the call runs. |
| Depends on | useSuspendTenant.suspend (ST-TNT01-009-FE-06); OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/SuspendDialog/SuspendDialog.tsx` |
| HF reference | HF-PLT-42-tenants.html; states main, no-tenants-yet, loading, suspend-dialog; blocks Modal 'Suspend'; UX cases UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-05 useTenants

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useTenants.ts` (new). Test file: `frontend/src/features/platform/hooks/useTenants.test.ts`. |
| Classes and methods | useTenants: load |
| What to do | `load`: Call TenantsApi.list with page, search, state filter and sort through the shared query client; server paged; return rows, tiles, loading, error. |
| Depends on | TenantsApi.list (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useTenants.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-42-tenants.html; UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-06 useSuspendTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useSuspendTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useSuspendTenant.test.ts`. |
| Classes and methods | useSuspendTenant: suspend |
| What to do | `suspend`: Call TenantsApi.suspend with the reason and a new Idempotency-Key; on success refresh useTenants and useTenant. |
| Depends on | TenantsApi.suspend (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useSuspendTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-42-tenants.html; UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-07 useReactivateTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useReactivateTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useReactivateTenant.test.ts`. |
| Classes and methods | useReactivateTenant: reactivate |
| What to do | `reactivate`: Call TenantsApi.reactivate with a new Idempotency-Key; on success refresh useTenants and useTenant. |
| Depends on | TenantsApi.reactivate (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useReactivateTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-42-tenants.html; UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-08 TenantsApi

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `frontend/src/features/platform/services/tenants.service.ts` (new). Test file: `frontend/src/features/platform/services/tenants.service.test.ts`. |
| Classes and methods | TenantsApi: list, create, read, suspend, reactivate, offboard |
| What to do | `list`: GET tenants with page, search, state filter and sort.<br>`create`: POST the tenant with an Idempotency-Key; the answer says whether the invitation e-mail was sent.<br>`read`: GET one tenant with its history.<br>`suspend`: POST suspend with the reason and an Idempotency-Key.<br>`reactivate`: POST reactivate with an Idempotency-Key.<br>`offboard`: POST offboard with the reason, the typed short code and an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/services/tenants.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-42-tenants.html; UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-009-FE-09 TenantsListRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/platform/tenants/page.tsx` (new). |
| Classes and methods | TenantsListRoute: default export |
| What to do | Return TenantsListPage only; no logic here (F1). |
| Depends on | TenantsListPage (ST-TNT01-009-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TNT01-009. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/app/(platform)/platform/tenants/page.tsx` |
| HF reference | HF-PLT-42-tenants.html; states main, no-tenants-yet, loading, suspend-dialog; blocks the whole screen; UX cases UX-PLT-42-main, UX-PLT-42-no-tenants-yet, UX-PLT-42-loading, UX-PLT-42-suspend-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-009-FE-01 | AC-US-TNT01-009-01, AC-US-TNT01-009-02, AC-US-TNT01-009-03, AC-US-TNT01-009-04, AC-US-TNT01-009-05, AC-US-TNT01-009-06 | TC-TNT01-009-E01, TC-TNT01-009-J01, TC-TNT01-009-E02, TC-TNT01-009-J02, TC-TNT01-009-E03, TC-TNT01-009-J03, TC-TNT01-009-E04, TC-TNT01-009-J04, TC-TNT01-009-E05, TC-TNT01-009-J05, TC-TNT01-009-E06, TC-TNT01-009-J06, TC-TNT01-009-C01, TC-TNT01-009-C04, TC-TNT01-009-C05 | `frontend/src/features/platform/components/TenantsListPage/TenantsListPage.tsx` | section 6, slice 9 |
| ST-TNT01-009-FE-02 | - | - | `frontend/src/features/platform/components/TenantSummaryTiles/TenantSummaryTiles.tsx` | section 6, slice 9 |
| ST-TNT01-009-FE-03 | - | - | `frontend/src/features/platform/components/TenantsTable/TenantsTable.tsx` | section 6, slice 9 |
| ST-TNT01-009-FE-04 | - | - | `frontend/src/features/platform/components/SuspendDialog/SuspendDialog.tsx` | section 6, slice 9 |
| ST-TNT01-009-FE-05 | - | - | `frontend/src/features/platform/hooks/useTenants.ts` | section 6, slice 9 |
| ST-TNT01-009-FE-06 | - | - | `frontend/src/features/platform/hooks/useSuspendTenant.ts` | section 6, slice 9 |
| ST-TNT01-009-FE-07 | - | - | `frontend/src/features/platform/hooks/useReactivateTenant.ts` | section 6, slice 9 |
| ST-TNT01-009-FE-08 | - | - | `frontend/src/features/platform/services/tenants.service.ts` | section 6, slice 9 |
| ST-TNT01-009-FE-09 | - | - | `frontend/src/app/(platform)/platform/tenants/page.tsx` | section 6, slice 9 |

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
| TBD-TNT01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
