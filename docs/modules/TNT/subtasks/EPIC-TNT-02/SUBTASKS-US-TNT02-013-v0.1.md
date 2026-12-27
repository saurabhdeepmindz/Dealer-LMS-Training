# Sub-tasks · US-TNT02-013 Tenant administrator sees usage against limits and asks for a change (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-013** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-013 Tenant administrator sees usage against limits and asks for a change (phase 2) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Front end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 13; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 8 (1 security) |
| Contracts | API-RES-06, API-SET-09 |
| Items decided later (TBD) | TBD-TNT02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-013-01 | AC-TNT02-38-09 | Given the page opens, then it shows one card each for assistant questions, language-model calls and speech minutes, with the number used of the limit, a progress bar, the percent used, what is left and a state label ('Within limit', amber near limit, 'Limit reached'). | TC-TNT02-013-J01 | TC-TNT02-013-E01 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-02 | AC-TNT02-38-10 | Given a figure passes 80 percent, then a warning message and an amber state label show on that card. | TC-TNT02-013-J02 | TC-TNT02-013-E02 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-03 | AC-TNT02-38-11 | Given a limit is reached, then a red message at the top names the capability, says the assistant answers from approved answers only until the reset date and that customers can still ask questions; the card shows 'Limit reached', 100 percent and 0 left. | TC-TNT02-013-J03 | TC-TNT02-013-E03 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-04 | AC-TNT02-38-12 | Given there is no use yet, then the cards show zero with empty bars and a message that no use is counted yet. | TC-TNT02-013-J04 | TC-TNT02-013-E04 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-05 | AC-TNT02-38-13 | Given the Period dropdown, then it offers 'This month' and 'Last month' and the figures follow the choice. | TC-TNT02-013-J05 | TC-TNT02-013-E05 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-06 | AC-TNT02-38-14 | Given the administrator selects Request a change or Ask for more, then a dialog opens with the limit, the new number, the reason, Send and Cancel; after Send it confirms that the request was sent. | TC-TNT02-013-J06 | TC-TNT02-013-E06 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-07 | AC-TNT02-38-15 | Given the page, then it states that limits are set by the platform owner and can be seen but not changed here. | TC-TNT02-013-J07 | TC-TNT02-013-E07 | ST-TNT02-013-FE-01 |
| AC-US-TNT02-013-08 | AC-SEC-TNT02-38-06 | Given the Request a change dialog, when the reason is shown on the platform side, then it is shown as plain text. | TC-TNT02-013-S01 (security) | - | ST-TNT02-013-FE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-06 | TC-TNT02-013-C06 | ST-TNT02-013-FE-01 |
| API-SET-09 | TC-TNT02-013-C09 | ST-TNT02-013-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TNT02-013-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-38-main | TEN-38 main view | HF-TEN-38-usage-and-limits.html |
| UX-TEN-38-limit-reached | TEN-38 limit reached | HF-TEN-38-usage-and-limits.html#limit-reached |
| UX-TEN-38-no-usage-yet | TEN-38 no usage yet | HF-TEN-38-usage-and-limits.html#no-usage-yet |
| UX-TEN-38-request-change | TEN-38 request a change dialog | HF-TEN-38-usage-and-limits.html#request-change |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TNT02-013-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| Capability | ST-TNT02-004-BE-03 | ST-TNT02-013-FE-07 |

## 4. Work order (test first)

Start with card ST-TNT02-013-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-013-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-013-FE-07 | supporting unit test | changeRequestSchema: parse |
| 2 | ST-TNT02-013-FE-06 | supporting unit test | UsageApi: read, requestChange |
| 3 | ST-TNT02-013-FE-04 | supporting unit test | useTenantUsage: load |
| 4 | ST-TNT02-013-FE-05 | supporting unit test | useRequestChange: send |
| 5 | ST-TNT02-013-FE-01 | TC-TNT02-013-E01, TC-TNT02-013-J01, TC-TNT02-013-E02, TC-TNT02-013-J02, TC-TNT02-013-E03, TC-TNT02-013-J03, TC-TNT02-013-E04, TC-TNT02-013-J04, TC-TNT02-013-E05, TC-TNT02-013-J05, TC-TNT02-013-E06, TC-TNT02-013-J06, TC-TNT02-013-E07, TC-TNT02-013-J07, TC-TNT02-013-C06, TC-TNT02-013-C09 | TenantUsagePage: render |
| 6 | ST-TNT02-013-FE-02 | supporting unit test | UsageCard: render |
| 7 | ST-TNT02-013-FE-03 | TC-TNT02-013-S01 | RequestChangeDialog: render, submit |
| 8 | ST-TNT02-013-FE-08 | supporting unit test | TenantUsageRoute: default export |

## 5. The sub-tasks

### ST-TNT02-013-FE-01 TenantUsagePage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.tsx` (new). Test file: `frontend/src/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.test.tsx`. |
| Classes and methods | TenantUsagePage: render |
| What to do | `render`: Period switch (this month, last month); one UsageCard per capability with the bar, percent, left and 'Ask for more'; the alert for over 80 percent or a reached limit with the reset date; the 'no usage yet' state.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useTenantUsage.load (ST-TNT02-013-FE-04); UsageCard (ST-TNT02-013-FE-02) |
| Test first | Cases TC-TNT02-013-C06, TC-TNT02-013-C09, TC-TNT02-013-E01, TC-TNT02-013-E02, TC-TNT02-013-E03, TC-TNT02-013-E04, TC-TNT02-013-E05, TC-TNT02-013-E06, TC-TNT02-013-E07, TC-TNT02-013-J01, TC-TNT02-013-J02, TC-TNT02-013-J03, TC-TNT02-013-J04, TC-TNT02-013-J05, TC-TNT02-013-J06, TC-TNT02-013-J07. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.tsx` |
| HF reference | HF-TEN-38-usage-and-limits.html; states main, limit-reached, no-usage-yet, request-change; blocks Period selector and Request a change button; Alert over 80 percent or limit reached; UX cases UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-013-C06, TC-TNT02-013-C09, TC-TNT02-013-E01, TC-TNT02-013-E02, TC-TNT02-013-E03, TC-TNT02-013-E04, TC-TNT02-013-E05, TC-TNT02-013-E06, TC-TNT02-013-E07, TC-TNT02-013-J01, TC-TNT02-013-J02, TC-TNT02-013-J03, TC-TNT02-013-J04, TC-TNT02-013-J05, TC-TNT02-013-J06, TC-TNT02-013-J07). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-02 UsageCard

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/components/UsageCard/UsageCard.tsx` (new). Test file: `frontend/src/features/tenant-settings/components/UsageCard/UsageCard.test.tsx`. |
| Classes and methods | UsageCard: render |
| What to do | `render`: Show capability name, used, limit, percent and left from the props; bar normal below 80 percent, warning from 80, over at 100; 'Ask for more' opens RequestChangeDialog. |
| Depends on | RequestChangeDialog (ST-TNT02-013-FE-03) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/components/UsageCard/UsageCard.tsx` |
| HF reference | HF-TEN-38-usage-and-limits.html; states main, limit-reached, no-usage-yet, request-change; blocks Card per capability with bar; UX cases UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-03 RequestChangeDialog

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.tsx` (new). Test file: `frontend/src/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.test.tsx`. |
| Classes and methods | RequestChangeDialog: render, submit |
| What to do | **Call OutputEncoder** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Draw capability, wanted number and reason; the platform contact name is TBD-TNT02-03 (not shown).<br>`submit`: Validate with changeRequestSchema; call useRequestChange.send with a new Idempotency-Key; disable the button while sending; show the reason back as text through OutputEncoder. |
| Depends on | useRequestChange.send (ST-TNT02-013-FE-05); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Cases TC-TNT02-013-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.tsx` |
| OWASP | A03 · AC-SEC-TNT02-38-06 · The reason is shown as plain text wherever it is displayed |
| HF reference | HF-TEN-38-usage-and-limits.html; states main, limit-reached, no-usage-yet, request-change; blocks Dialog 'Request a change'; UX cases UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-013-S01). The security test TC-TNT02-013-S01 of AC-SEC-TNT02-38-06 passes, and `@owasp A03 AC-SEC-TNT02-38-06` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-04 useTenantUsage

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useTenantUsage.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useTenantUsage.test.ts`. |
| Classes and methods | useTenantUsage: load |
| What to do | `load`: Call UsageApi.read with the period; the tenant comes from the session, never from the page; return loading, error, data. |
| Depends on | UsageApi.read (ST-TNT02-013-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/hooks/useTenantUsage.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-38-usage-and-limits.html; UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-05 useRequestChange

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/hooks/useRequestChange.ts` (new). Test file: `frontend/src/features/tenant-settings/hooks/useRequestChange.test.ts`. |
| Classes and methods | useRequestChange: send |
| What to do | `send`: Call UsageApi.requestChange with a new Idempotency-Key; return the standard error code on failure. |
| Depends on | UsageApi.requestChange (ST-TNT02-013-FE-06) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/hooks/useRequestChange.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-38-usage-and-limits.html; UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-06 UsageApi

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/services/usage.service.ts` (new). Test file: `frontend/src/features/tenant-settings/services/usage.service.test.ts`. |
| Classes and methods | UsageApi: read, requestChange |
| What to do | `read`: GET own usage for this month or last month; no tenant id is sent.<br>`requestChange`: POST the change request with an Idempotency-Key. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/services/usage.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-38-usage-and-limits.html; UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-07 changeRequestSchema

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/tenant-settings/schemas/changeRequestSchema.ts` (new). Test file: `frontend/src/features/tenant-settings/schemas/changeRequestSchema.test.ts`. |
| Classes and methods | changeRequestSchema: parse |
| What to do | `parse`: Capability from the list; whole number above 0; reason not empty and up to the server limit; return field errors. |
| Depends on | Capability (ST-TNT02-004-BE-03) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/features/tenant-settings/schemas/changeRequestSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-38-usage-and-limits.html; UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-013-FE-08 TenantUsageRoute

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/results/usage/page.tsx` (new). |
| Classes and methods | TenantUsageRoute: default export |
| What to do | Return TenantUsagePage only; no logic here (F1). |
| Depends on | TenantUsagePage (ST-TNT02-013-FE-01) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TNT02-013. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/frontend/src/app/(console)/results/usage/page.tsx` |
| HF reference | HF-TEN-38-usage-and-limits.html; states main, limit-reached, no-usage-yet, request-change; blocks the whole screen; UX cases UX-TEN-38-main, UX-TEN-38-limit-reached, UX-TEN-38-no-usage-yet, UX-TEN-38-request-change |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-013-FE-01 | AC-US-TNT02-013-01, AC-US-TNT02-013-02, AC-US-TNT02-013-03, AC-US-TNT02-013-04, AC-US-TNT02-013-05, AC-US-TNT02-013-06, AC-US-TNT02-013-07 | TC-TNT02-013-E01, TC-TNT02-013-J01, TC-TNT02-013-E02, TC-TNT02-013-J02, TC-TNT02-013-E03, TC-TNT02-013-J03, TC-TNT02-013-E04, TC-TNT02-013-J04, TC-TNT02-013-E05, TC-TNT02-013-J05, TC-TNT02-013-E06, TC-TNT02-013-J06, TC-TNT02-013-E07, TC-TNT02-013-J07, TC-TNT02-013-C06, TC-TNT02-013-C09 | `frontend/src/features/tenant-settings/components/TenantUsagePage/TenantUsagePage.tsx` | section 6, slice 13 |
| ST-TNT02-013-FE-02 | - | - | `frontend/src/features/tenant-settings/components/UsageCard/UsageCard.tsx` | section 6, slice 13 |
| ST-TNT02-013-FE-03 | AC-US-TNT02-013-08 | TC-TNT02-013-S01 | `frontend/src/features/tenant-settings/components/RequestChangeDialog/RequestChangeDialog.tsx` | section 6, slice 13 |
| ST-TNT02-013-FE-04 | - | - | `frontend/src/features/tenant-settings/hooks/useTenantUsage.ts` | section 6, slice 13 |
| ST-TNT02-013-FE-05 | - | - | `frontend/src/features/tenant-settings/hooks/useRequestChange.ts` | section 6, slice 13 |
| ST-TNT02-013-FE-06 | - | - | `frontend/src/features/tenant-settings/services/usage.service.ts` | section 6, slice 13 |
| ST-TNT02-013-FE-07 | - | - | `frontend/src/features/tenant-settings/schemas/changeRequestSchema.ts` | section 6, slice 13 |
| ST-TNT02-013-FE-08 | - | - | `frontend/src/app/(console)/results/usage/page.tsx` | section 6, slice 13 |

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
| TBD-TNT02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
