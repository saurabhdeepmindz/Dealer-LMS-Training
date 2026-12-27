# Sub-tasks · US-TNT02-012 Platform administrator sees usage against limits and sets limits (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-012** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-012 Platform administrator sees usage against limits and sets limits (phase 2) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 12; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 7 (1 security) |
| Contracts | API-PLT-10, API-PLT-11 |
| Items decided later (TBD) | TBD-TNT02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-012-01 | AC-TNT02-46-14 | Given the page opens, then it shows a table of tenants with the assistant-question, language-model and speech figures against each limit, with bars that are amber from 80 percent and red at 100 percent, and a note that names the tenants over 80 percent. | TC-TNT02-012-J01 | TC-TNT02-012-E01 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-02 | AC-TNT02-46-15 | Given a tenant is over 100 percent, then its figure shows 'over 100%' in red and a note says the capability stops with a clear message while the assistant keeps answering from approved content only. | TC-TNT02-012-J02 | TC-TNT02-012-E02 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-03 | AC-TNT02-46-16 | Given a tenant has no limit, then its row shows 'No limit set' instead of a bar and no amber or red colour. | TC-TNT02-012-J03 | TC-TNT02-012-E03 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-04 | AC-TNT02-46-17 | Given the figures are being fetched, then the table shows a loading state in place of the rows and no old figures. | TC-TNT02-012-J04 | TC-TNT02-012-E04 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-05 | AC-TNT02-46-18 | Given the administrator selects Set limits on a tenant, then the Set limits drawer opens, titled with the tenant name, with fields for the three monthly limits, the voice conversation length (platform default 300 seconds, from 30 to 1800), switches for the language-model fallback, WhatsApp sharing and public API access, and Cancel and Save. | TC-TNT02-012-J05 | TC-TNT02-012-E05 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-06 | AC-TNT02-46-19 | Given the page, then it shows the Month dropdown, the Export button and a note that invoicing is outside the platform. | TC-TNT02-012-J06 | TC-TNT02-012-E06 | ST-TNT02-012-FE-01 |
| AC-US-TNT02-012-07 | AC-SEC-TNT02-46-08 | Given a tenant name that holds markup or script, when the table shows it, then it is shown as plain text. | TC-TNT02-012-S01 (security) | - | ST-TNT02-012-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-10 | TC-TNT02-012-C10 | ST-TNT02-012-FE-01 |
| API-PLT-11 | TC-TNT02-012-C11 | ST-TNT02-012-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT02-012-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-PLT-46-main | PLT-46 main view | HF-PLT-46-limits-and-usage-all-tenants.html |
| UX-PLT-46-over-100-percent | PLT-46 over 100 percent | HF-PLT-46-limits-and-usage-all-tenants.html#over-100-percent |
| UX-PLT-46-no-limit-set | PLT-46 no limit set | HF-PLT-46-limits-and-usage-all-tenants.html#no-limit-set |
| UX-PLT-46-loading | PLT-46 loading | HF-PLT-46-limits-and-usage-all-tenants.html#loading |
| UX-PLT-46-limits-drawer | PLT-46 set limits drawer | HF-PLT-46-limits-and-usage-all-tenants.html#limits-drawer |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT02-012-FE-02 |

## 4. Work order (test first)

Start with card ST-TNT02-012-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-012-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-012-FE-07 | supporting unit test | limitsSchema: parse |
| 2 | ST-TNT02-012-FE-06 | supporting unit test | LimitsApi: list, setLimits |
| 3 | ST-TNT02-012-FE-04 | supporting unit test | useLimits: load |
| 4 | ST-TNT02-012-FE-05 | supporting unit test | useSaveLimits: save |
| 5 | ST-TNT02-012-FE-01 | TC-TNT02-012-E01, TC-TNT02-012-J01, TC-TNT02-012-E02, TC-TNT02-012-J02, TC-TNT02-012-E03, TC-TNT02-012-J03, TC-TNT02-012-E04, TC-TNT02-012-J04, TC-TNT02-012-E05, TC-TNT02-012-J05, TC-TNT02-012-E06, TC-TNT02-012-J06, TC-TNT02-012-C10, TC-TNT02-012-C11 | LimitsUsagePage: render |
| 6 | ST-TNT02-012-FE-02 | TC-TNT02-012-S01 | UsageTable: render |
| 7 | ST-TNT02-012-FE-03 | supporting unit test | LimitsDrawer: render, submit |
| 8 | ST-TNT02-012-FE-08 | supporting unit test | LimitsUsageRoute: default export |

## 5. The sub-tasks

### ST-TNT02-012-FE-01 LimitsUsagePage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/LimitsUsagePage/LimitsUsagePage.tsx` (new). Test file: `frontend/src/features/platform/components/LimitsUsagePage/LimitsUsagePage.test.tsx`. |
| Classes and methods | LimitsUsagePage: render |
| What to do | `render`:<br>1. Draw the alert from the response flags, the toolbar (search, month; Export is TBD-TNT02-01), UsageTable and LimitsDrawer.<br>2. Data from useLimits; skeleton rows while loading.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | UsageTable (ST-TNT02-012-FE-02); LimitsDrawer (ST-TNT02-012-FE-03) |
| Test first | Cases TC-TNT02-012-C10, TC-TNT02-012-C11, TC-TNT02-012-E01, TC-TNT02-012-E02, TC-TNT02-012-E03, TC-TNT02-012-E04, TC-TNT02-012-E05, TC-TNT02-012-E06, TC-TNT02-012-J01, TC-TNT02-012-J02, TC-TNT02-012-J03, TC-TNT02-012-J04, TC-TNT02-012-J05, TC-TNT02-012-J06. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/LimitsUsagePage/LimitsUsagePage.tsx` |
| HF reference | HF-PLT-46-limits-and-usage-all-tenants.html; states main, over-100-percent, no-limit-set, loading, limits-drawer; blocks Alert 'passed 80 percent' or 'over a limit'; Toolbar: search, month, Export; UX cases UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-012-C10, TC-TNT02-012-C11, TC-TNT02-012-E01, TC-TNT02-012-E02, TC-TNT02-012-E03, TC-TNT02-012-E04, TC-TNT02-012-E05, TC-TNT02-012-E06, TC-TNT02-012-J01, TC-TNT02-012-J02, TC-TNT02-012-J03, TC-TNT02-012-J04, TC-TNT02-012-J05, TC-TNT02-012-J06). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-02 UsageTable

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/platform/components/UsageTable/UsageTable.tsx` (new). Test file: `frontend/src/features/platform/components/UsageTable/UsageTable.test.tsx`. |
| Classes and methods | UsageTable: render |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`:<br>1. Rows come from useLimits (server paged, B19, F22; search and month filter sent to the server).<br>2. Bars: normal, warning at 80 percent, over at 100 percent; the 'no limit set' row says so.<br>3. Tenant names through OutputEncoder.<br>4. 'Set limits' opens LimitsDrawer. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); useLimits.load (ST-TNT02-012-FE-04); LimitsDrawer (ST-TNT02-012-FE-03) |
| Test first | Cases TC-TNT02-012-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/UsageTable/UsageTable.tsx` |
| OWASP | A03 · AC-SEC-TNT02-46-08 · A tenant name with markup is shown as plain text in the table |
| HF reference | HF-PLT-46-limits-and-usage-all-tenants.html; states main, over-100-percent, no-limit-set, loading, limits-drawer; blocks Table with usage bars and Set limits; UX cases UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-012-S01). The security test TC-TNT02-012-S01 of AC-SEC-TNT02-46-08 passes, and `@owasp A03 AC-SEC-TNT02-46-08` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-03 LimitsDrawer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/components/LimitsDrawer/LimitsDrawer.tsx` (new). Test file: `frontend/src/features/platform/components/LimitsDrawer/LimitsDrawer.test.tsx`. |
| Classes and methods | LimitsDrawer: render, submit |
| What to do | `render`: Draw the three limit fields, the two switches and the voice length, filled from the row; empty means no limit.<br>`submit`: Validate with limitsSchema; call useSaveLimits with a new Idempotency-Key and the version; on 409 reload. |
| Depends on | useSaveLimits.save (ST-TNT02-012-FE-05) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/components/LimitsDrawer/LimitsDrawer.tsx` |
| HF reference | HF-PLT-46-limits-and-usage-all-tenants.html; states main, over-100-percent, no-limit-set, loading, limits-drawer; blocks Drawer 'set limits' with switches; UX cases UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-04 useLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useLimits.ts` (new). Test file: `frontend/src/features/platform/hooks/useLimits.test.ts`. |
| Classes and methods | useLimits: load |
| What to do | `load`: Call LimitsApi.list with page, search and month through the shared query client; server paged; return loading, error, data. |
| Depends on | LimitsApi.list (ST-TNT02-012-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/hooks/useLimits.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-46-limits-and-usage-all-tenants.html; UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-05 useSaveLimits

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/hooks/useSaveLimits.ts` (new). Test file: `frontend/src/features/platform/hooks/useSaveLimits.test.ts`. |
| Classes and methods | useSaveLimits: save |
| What to do | `save`: Call LimitsApi.setLimits with a new Idempotency-Key and the version; on success refresh useLimits; return the error code on failure. |
| Depends on | LimitsApi.setLimits (ST-TNT02-012-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/hooks/useSaveLimits.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-46-limits-and-usage-all-tenants.html; UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-06 LimitsApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/services/limits.service.ts` (new). Test file: `frontend/src/features/platform/services/limits.service.test.ts`. |
| Classes and methods | LimitsApi: list, setLimits |
| What to do | `list`: GET usage against limits with page, search and month through the shared api client.<br>`setLimits`: PUT the limits of one tenant with the version and an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/services/limits.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-46-limits-and-usage-all-tenants.html; UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-07 limitsSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/platform/schemas/limitsSchema.ts` (new). Test file: `frontend/src/features/platform/schemas/limitsSchema.test.ts`. |
| Classes and methods | limitsSchema: parse |
| What to do | `parse`: Whole numbers from 0 up; empty clears a limit; voice length 30 to 1800; return field errors; the server checks again. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/platform/schemas/limitsSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-PLT-46-limits-and-usage-all-tenants.html; UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-012-FE-08 LimitsUsageRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(platform)/platform/limits/page.tsx` (new). |
| Classes and methods | LimitsUsageRoute: default export |
| What to do | Return LimitsUsagePage only; no logic here (F1). |
| Depends on | LimitsUsagePage (ST-TNT02-012-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TNT02-012. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/app/(platform)/platform/limits/page.tsx` |
| HF reference | HF-PLT-46-limits-and-usage-all-tenants.html; states main, over-100-percent, no-limit-set, loading, limits-drawer; blocks the whole screen; UX cases UX-PLT-46-main, UX-PLT-46-over-100-percent, UX-PLT-46-no-limit-set, UX-PLT-46-loading, UX-PLT-46-limits-drawer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-012-FE-01 | AC-US-TNT02-012-01, AC-US-TNT02-012-02, AC-US-TNT02-012-03, AC-US-TNT02-012-04, AC-US-TNT02-012-05, AC-US-TNT02-012-06 | TC-TNT02-012-E01, TC-TNT02-012-J01, TC-TNT02-012-E02, TC-TNT02-012-J02, TC-TNT02-012-E03, TC-TNT02-012-J03, TC-TNT02-012-E04, TC-TNT02-012-J04, TC-TNT02-012-E05, TC-TNT02-012-J05, TC-TNT02-012-E06, TC-TNT02-012-J06, TC-TNT02-012-C10, TC-TNT02-012-C11 | `frontend/src/features/platform/components/LimitsUsagePage/LimitsUsagePage.tsx` | section 6, slice 12 |
| ST-TNT02-012-FE-02 | AC-US-TNT02-012-07 | TC-TNT02-012-S01 | `frontend/src/features/platform/components/UsageTable/UsageTable.tsx` | section 6, slice 12 |
| ST-TNT02-012-FE-03 | - | - | `frontend/src/features/platform/components/LimitsDrawer/LimitsDrawer.tsx` | section 6, slice 12 |
| ST-TNT02-012-FE-04 | - | - | `frontend/src/features/platform/hooks/useLimits.ts` | section 6, slice 12 |
| ST-TNT02-012-FE-05 | - | - | `frontend/src/features/platform/hooks/useSaveLimits.ts` | section 6, slice 12 |
| ST-TNT02-012-FE-06 | - | - | `frontend/src/features/platform/services/limits.service.ts` | section 6, slice 12 |
| ST-TNT02-012-FE-07 | - | - | `frontend/src/features/platform/schemas/limitsSchema.ts` | section 6, slice 12 |
| ST-TNT02-012-FE-08 | - | - | `frontend/src/app/(platform)/platform/limits/page.tsx` | section 6, slice 12 |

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
| TBD-TNT02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
