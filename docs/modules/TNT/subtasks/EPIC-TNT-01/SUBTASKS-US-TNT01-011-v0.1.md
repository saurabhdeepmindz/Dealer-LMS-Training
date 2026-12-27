# Sub-tasks · US-TNT01-011 Platform administrator reads a tenant and suspends, reactivates or offboards it (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-011 Platform administrator reads a tenant and suspends, reactivates or offboards it (phase 2) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 8 (0 security) |
| Contracts | API-PLT-03, API-PLT-04, API-PLT-05, API-PLT-06 |
| Items decided later (TBD) | TBD-TNT01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-011-01 | AC-TNT01-44-02 | Given the tenant page, when it opens, then it shows the details list, the actions that fit the state, the summary Models and avatar with its link, the summary Limits and usage with its link, and the History table. | TC-TNT01-011-J01 | TC-TNT01-011-E01 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-02 | AC-TNT01-44-03 | Given an Active tenant, when the page opens, then it shows the badge Active and the buttons Suspend and (on this page only) Offboard. | TC-TNT01-011-J02 | TC-TNT01-011-E02 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-03 | AC-TNT01-44-04 | Given a Suspended tenant, when the page opens, then it shows the badge Suspended, the buttons Reactivate and Offboard, and no Suspend. | TC-TNT01-011-J03 | TC-TNT01-011-E03 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-04 | AC-TNT01-44-05 | Given an Offboarded tenant, when the page opens, then it shows the badge Offboarded, no action button, and the history, which is kept. | TC-TNT01-011-J04 | TC-TNT01-011-E04 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-05 | AC-TNT01-44-06 | Given the Suspend dialog, when it opens on this page, then it asks for a reason and has the buttons Cancel and Suspend, with Suspend off until a reason is typed. | TC-TNT01-011-J05 | TC-TNT01-011-E05 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-06 | AC-TNT01-44-09 | Given Offboard step 1, when the dialog opens, then it warns that customer data and keys are removed for good, asks for a reason, and has Cancel and Continue, with Continue off until a reason is typed. | TC-TNT01-011-J06 | TC-TNT01-011-E06 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-07 | AC-TNT01-44-10 | Given Offboard step 2, when the dialog opens, then it asks the person to type the tenant code again, and the button Offboard stays off until the typed text equals the tenant code. | TC-TNT01-011-J07 | TC-TNT01-011-E07 | ST-TNT01-011-FE-01 |
| AC-US-TNT01-011-08 | AC-TNT01-44-16 | Given the History table, when the page shows it, then it shows When, By, Change and Reason for every row. | TC-TNT01-011-J08 | TC-TNT01-011-E08 | ST-TNT01-011-FE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-03 | TC-TNT01-011-C03 | ST-TNT01-011-FE-01 |
| API-PLT-04 | TC-TNT01-011-C04 | ST-TNT01-011-FE-01 |
| API-PLT-05 | TC-TNT01-011-C05 | ST-TNT01-011-FE-01 |
| API-PLT-06 | TC-TNT01-011-C06 | ST-TNT01-011-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT01-011-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-44-active | PLT-44 active | HF-PLT-44-tenant-details-and-lifecycle.html#active |
| UX-PLT-44-suspended | PLT-44 suspended | HF-PLT-44-tenant-details-and-lifecycle.html#suspended |
| UX-PLT-44-offboarded | PLT-44 offboarded | HF-PLT-44-tenant-details-and-lifecycle.html#offboarded |
| UX-PLT-44-suspend-dialog | PLT-44 suspend dialog | HF-PLT-44-tenant-details-and-lifecycle.html#suspend-dialog |
| UX-PLT-44-offboard-dialog | PLT-44 offboard dialog step 1 | HF-PLT-44-tenant-details-and-lifecycle.html#offboard-dialog |
| UX-PLT-44-offboard-dialog | PLT-44 offboard dialog step 2 (confirm) | HF-PLT-44-tenant-details-and-lifecycle.html#offboard-dialog |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT01-011-FE-01, ST-TNT01-011-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SuspendDialog | ST-TNT01-009-FE-04 | ST-TNT01-011-FE-01 |
| TenantsApi | ST-TNT01-009-FE-08 | ST-TNT01-011-FE-05, ST-TNT01-011-FE-06 |

## 4. Work order (test first)

Start with card ST-TNT01-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-011-FE-07 | supporting unit test | offboardSchema: parse |
| 2 | ST-TNT01-011-FE-05 | supporting unit test | useTenant: load |
| 3 | ST-TNT01-011-FE-06 | supporting unit test | useOffboardTenant: offboard |
| 4 | ST-TNT01-011-FE-01 | TC-TNT01-011-E01, TC-TNT01-011-J01, TC-TNT01-011-E02, TC-TNT01-011-J02, TC-TNT01-011-E03, TC-TNT01-011-J03, TC-TNT01-011-E04, TC-TNT01-011-J04, TC-TNT01-011-E05, TC-TNT01-011-J05, TC-TNT01-011-E06, TC-TNT01-011-J06, TC-TNT01-011-E07, TC-TNT01-011-J07, TC-TNT01-011-E08, TC-TNT01-011-J08, TC-TNT01-011-C03, TC-TNT01-011-C04, TC-TNT01-011-C05, TC-TNT01-011-C06 | TenantDetailPage: render |
| 5 | ST-TNT01-011-FE-02 | supporting unit test | TenantDetailsCard: render |
| 6 | ST-TNT01-011-FE-03 | supporting unit test | HistoryTable: render |
| 7 | ST-TNT01-011-FE-04 | supporting unit test | OffboardDialog: render, confirmStep1, confirmStep2 |
| 8 | ST-TNT01-011-FE-08 | supporting unit test | TenantDetailRoute: default export |

## 5. The sub-tasks

### ST-TNT01-011-FE-01 TenantDetailPage

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/components/TenantDetailPage/TenantDetailPage.tsx` (new). Test file: `frontend/src/features/platform/components/TenantDetailPage/TenantDetailPage.test.tsx`. |
| Classes and methods | TenantDetailPage: render |
| What to do | `render`: State badge and buttons by state (Suspend or Reactivate, Offboard); cards for details, models and usage links (PLT-45 and PLT-46), history table newest first; a broken history shows a warning from historyIntact: false; all text through OutputEncoder.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useTenant.load (ST-TNT01-011-FE-05); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); SuspendDialog.confirm (ST-TNT01-009-FE-04) |
| Test first | Cases TC-TNT01-011-C03, TC-TNT01-011-C04, TC-TNT01-011-C05, TC-TNT01-011-C06, TC-TNT01-011-E01, TC-TNT01-011-E02, TC-TNT01-011-E03, TC-TNT01-011-E04, TC-TNT01-011-E05, TC-TNT01-011-E06, TC-TNT01-011-E07, TC-TNT01-011-E08, TC-TNT01-011-J01, TC-TNT01-011-J02, TC-TNT01-011-J03, TC-TNT01-011-J04, TC-TNT01-011-J05, TC-TNT01-011-J06, TC-TNT01-011-J07, TC-TNT01-011-J08. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/TenantDetailPage/TenantDetailPage.tsx` |
| HF reference | HF-PLT-44-tenant-details-and-lifecycle.html; states active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog; blocks Page head with state badge and actions; UX cases UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-011-C03, TC-TNT01-011-C04, TC-TNT01-011-C05, TC-TNT01-011-C06, TC-TNT01-011-E01, TC-TNT01-011-E02, TC-TNT01-011-E03, TC-TNT01-011-E04, TC-TNT01-011-E05, TC-TNT01-011-E06, TC-TNT01-011-E07, TC-TNT01-011-E08, TC-TNT01-011-J01, TC-TNT01-011-J02, TC-TNT01-011-J03, TC-TNT01-011-J04, TC-TNT01-011-J05, TC-TNT01-011-J06, TC-TNT01-011-J07, TC-TNT01-011-J08). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-02 TenantDetailsCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/TenantDetailsCard/TenantDetailsCard.tsx` (new). Test file: `frontend/src/features/platform/components/TenantDetailsCard/TenantDetailsCard.test.tsx`. |
| Classes and methods | TenantDetailsCard: render |
| What to do | `render`: Show company, short code, programme, counts, models and usage as text; links open PLT-45 and PLT-46 (EPIC-TNT-02). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/TenantDetailsCard/TenantDetailsCard.tsx` |
| HF reference | HF-PLT-44-tenant-details-and-lifecycle.html; states active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog; blocks Details card (company, code, programme, counts, models, usage); UX cases UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-03 HistoryTable

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/HistoryTable/HistoryTable.tsx` (new). Test file: `frontend/src/features/platform/components/HistoryTable/HistoryTable.test.tsx`. |
| Classes and methods | HistoryTable: render |
| What to do | `render`: Show date, who, change and reason for each history row; reasons and names as text through OutputEncoder. |
| Depends on | OutputEncoder (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/HistoryTable/HistoryTable.tsx` |
| HF reference | HF-PLT-44-tenant-details-and-lifecycle.html; states active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog; blocks History table; UX cases UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-04 OffboardDialog

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/components/OffboardDialog/OffboardDialog.tsx` (new). Test file: `frontend/src/features/platform/components/OffboardDialog/OffboardDialog.test.tsx`. |
| Classes and methods | OffboardDialog: render, confirmStep1, confirmStep2 |
| What to do | `render`: Step 1: warning text, the deletion date from the server (TBD-TNT01-05) and the reason field; step 2: type the short code to confirm.<br>`confirmStep1`: Validate the reason with offboardSchema; when valid show step 2; nothing is sent yet.<br>`confirmStep2`: Step 1 asks for the reason; step 2 asks the person to type the short code of the tenant (offboardSchema compares ignoring case); useOffboardTenant with a new Idempotency-Key; the answer shows the deletion date. Offboarded tenants show the deletion date and no actions. |
| Depends on | useOffboardTenant.offboard (ST-TNT01-011-FE-06) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/components/OffboardDialog/OffboardDialog.tsx` |
| HF reference | HF-PLT-44-tenant-details-and-lifecycle.html; states active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog; blocks Modal offboard, two steps; UX cases UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-05 useTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useTenant.test.ts`. |
| Classes and methods | useTenant: load |
| What to do | `load`: Call TenantsApi.read with the tenant id through the shared query client; return loading, error, data. |
| Depends on | TenantsApi.read (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-44-tenant-details-and-lifecycle.html; UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-06 useOffboardTenant

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useOffboardTenant.ts` (new). Test file: `frontend/src/features/platform/hooks/useOffboardTenant.test.ts`. |
| Classes and methods | useOffboardTenant: offboard |
| What to do | `offboard`: Call TenantsApi.offboard with the reason, the typed short code and a new Idempotency-Key; on success refresh useTenant and useTenants; return the error code on failure. |
| Depends on | TenantsApi.offboard (ST-TNT01-009-FE-08) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/hooks/useOffboardTenant.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-44-tenant-details-and-lifecycle.html; UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-07 offboardSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/schemas/offboardSchema.ts` (new). Test file: `frontend/src/features/platform/schemas/offboardSchema.test.ts`. |
| Classes and methods | offboardSchema: parse |
| What to do | `parse`: Reason required and within the length; typed short code required (compared with the real code by the server, ignoring case). |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/features/platform/schemas/offboardSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-44-tenant-details-and-lifecycle.html; UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-011-FE-08 TenantDetailRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/platform/tenants/[tenantId]/page.tsx` (new). |
| Classes and methods | TenantDetailRoute: default export |
| What to do | Read tenantId from the path and pass it to TenantDetailPage; an unknown id is shown as not found by the server answer (no logic here, F1). |
| Depends on | TenantDetailPage (ST-TNT01-011-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TNT01-011. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/frontend/src/app/(platform)/platform/tenants/[tenantId]/page.tsx` |
| HF reference | HF-PLT-44-tenant-details-and-lifecycle.html; states active, suspended, offboarded, suspend-dialog, offboard-dialog, offboard-dialog; blocks the whole screen; UX cases UX-PLT-44-active, UX-PLT-44-suspended, UX-PLT-44-offboarded, UX-PLT-44-suspend-dialog, UX-PLT-44-offboard-dialog, UX-PLT-44-offboard-dialog |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-011-FE-01 | AC-US-TNT01-011-01, AC-US-TNT01-011-02, AC-US-TNT01-011-03, AC-US-TNT01-011-04, AC-US-TNT01-011-05, AC-US-TNT01-011-06, AC-US-TNT01-011-07, AC-US-TNT01-011-08 | TC-TNT01-011-E01, TC-TNT01-011-J01, TC-TNT01-011-E02, TC-TNT01-011-J02, TC-TNT01-011-E03, TC-TNT01-011-J03, TC-TNT01-011-E04, TC-TNT01-011-J04, TC-TNT01-011-E05, TC-TNT01-011-J05, TC-TNT01-011-E06, TC-TNT01-011-J06, TC-TNT01-011-E07, TC-TNT01-011-J07, TC-TNT01-011-E08, TC-TNT01-011-J08, TC-TNT01-011-C03, TC-TNT01-011-C04, TC-TNT01-011-C05, TC-TNT01-011-C06 | `frontend/src/features/platform/components/TenantDetailPage/TenantDetailPage.tsx` | section 6, slice 11 |
| ST-TNT01-011-FE-02 | - | - | `frontend/src/features/platform/components/TenantDetailsCard/TenantDetailsCard.tsx` | section 6, slice 11 |
| ST-TNT01-011-FE-03 | - | - | `frontend/src/features/platform/components/HistoryTable/HistoryTable.tsx` | section 6, slice 11 |
| ST-TNT01-011-FE-04 | - | - | `frontend/src/features/platform/components/OffboardDialog/OffboardDialog.tsx` | section 6, slice 11 |
| ST-TNT01-011-FE-05 | - | - | `frontend/src/features/platform/hooks/useTenant.ts` | section 6, slice 11 |
| ST-TNT01-011-FE-06 | - | - | `frontend/src/features/platform/hooks/useOffboardTenant.ts` | section 6, slice 11 |
| ST-TNT01-011-FE-07 | - | - | `frontend/src/features/platform/schemas/offboardSchema.ts` | section 6, slice 11 |
| ST-TNT01-011-FE-08 | - | - | `frontend/src/app/(platform)/platform/tenants/[tenantId]/page.tsx` | section 6, slice 11 |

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
| TBD-TNT01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
