# Sub-tasks · US-TEN02-009 Tenant administrator sees the dealer list and switches dealers on or off (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-009** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-009 Tenant administrator sees the dealer list and switches dealers on or off (phase 2) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 9; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 5 (1 security) |
| Contracts | API-NET-01, API-NET-04, API-NET-05 |
| Items decided later (TBD) | TBD-TEN02-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-009-01 | AC-TEN02-35-06 | Given a search that matches no dealer, when the page shows the result, then it shows 'No dealer found', the text 'No dealer matches' with the searched word, a Clear the search button and an Add this dealer button. | TC-TEN02-009-J01 | TC-TEN02-009-E01 | ST-TEN02-009-FE-03 |
| AC-US-TEN02-009-02 | AC-TEN02-35-17 | Given the list is shown, when the page loads, then each row shows Dealer, City, Dealer code, Group, Customers, Status, a QR code button and Deactivate (or Activate for an inactive dealer); the footer reads, for example, 'Showing 1 to 8 of 25 dealers (24 active, 1 inactive)'. | TC-TEN02-009-J02 | TC-TEN02-009-E02 | ST-TEN02-009-FE-03 |
| AC-US-TEN02-009-03 | AC-TEN02-35-23 | Given a Tenant Administrator opens the page for an inactive dealer, when the table shows it, then the row shows status Inactive and an Activate action, and the page explains that customers who scan it see a message instead of the programme. | TC-TEN02-009-J03 | TC-TEN02-009-E03 | ST-TEN02-009-FE-03 |
| AC-US-TEN02-009-04 | AC-TEN02-35-25 | Given the first release, when the Bulk upload button is shown, then it is a placeholder (bulk upload comes later, T-D9) and the dealers of the pilot are loaded into the database until it works. | TC-TEN02-009-J04 | TC-TEN02-009-E04 | ST-TEN02-009-FE-03 |
| AC-US-TEN02-009-05 | AC-SEC-TEN02-35-13 | Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | TC-TEN02-009-S01 (security) | - | ST-TEN02-009-FE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-01 | TC-TEN02-009-C01 | ST-TEN02-009-FE-03 |
| API-NET-04 | TC-TEN02-009-C04 | ST-TEN02-009-FE-03 |
| API-NET-05 | TC-TEN02-009-C05 | ST-TEN02-009-FE-03 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN02-009-FE-03:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-35-main | TEN-35 Dealers and QR codes (main list) | HF-TEN-35-dealers-and-qr-codes.html |
| UX-TEN-35-no-dealer-found | TEN-35-none No dealer found | HF-TEN-35-dealers-and-qr-codes.html#no-dealer-found |
| UX-TEN-35-add-dealer | TEN-35-add Add dealer | HF-TEN-35-dealers-and-qr-codes.html#add-dealer |
| UX-TEN-35-qr-code | TEN-35-qr QR code of a dealer | HF-TEN-35-dealers-and-qr-codes.html#qr-code |
| UX-TEN-35-inactive-dealer-scanned-by-a-customer | TEN-35-inactive Inactive dealer scanned by a customer (explanation block of the page; the customer side is slice 11) | HF-TEN-35-dealers-and-qr-codes.html#inactive-dealer-scanned-by-a-customer |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN02-009-FE-05 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN02-009-FE-12 |

## 4. Work order (test first)

Start with card ST-TEN02-009-FE-03: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-009-FE-03 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-009-FE-02 | supporting unit test | AddressMap: dealers |
| 2 | ST-TEN02-009-FE-13 | supporting unit test | DealerTypes: (types) |
| 3 | ST-TEN02-009-FE-12 | supporting unit test | dealerFilterSchema: parse |
| 4 | ST-TEN02-009-FE-11 | supporting unit test | DealersService: list, activate, deactivate, add, readQr |
| 5 | ST-TEN02-009-FE-09 | supporting unit test | useDealers: query |
| 6 | ST-TEN02-009-FE-10 | supporting unit test | useDealerStatus: mutate |
| 7 | ST-TEN02-009-FE-03 | TC-TEN02-009-E01, TC-TEN02-009-J01, TC-TEN02-009-E02, TC-TEN02-009-J02, TC-TEN02-009-E03, TC-TEN02-009-J03, TC-TEN02-009-E04, TC-TEN02-009-J04, TC-TEN02-009-C01, TC-TEN02-009-C04, TC-TEN02-009-C05 | DealersPage: render |
| 8 | ST-TEN02-009-FE-04 | supporting unit test | DealersSearchBar: render |
| 9 | ST-TEN02-009-FE-05 | TC-TEN02-009-S01 | DealersTable: render |
| 10 | ST-TEN02-009-FE-06 | supporting unit test | DealerStatusPill: render |
| 11 | ST-TEN02-009-FE-07 | supporting unit test | DealersFooter: render |
| 12 | ST-TEN02-009-FE-08 | supporting unit test | DeactivateDealerDialog: render |
| 13 | ST-TEN02-009-FE-01 | supporting unit test | DealersRoute: render |

## 5. The sub-tasks

### ST-TEN02-009-FE-01 DealersRoute (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/app/(console)/network/dealers/page.tsx` (new). |
| Classes and methods | DealersRoute: render |
| What to do | `render`:<br>1. Return DealersPage; no logic and no data call here.<br>2. The console shell is owned by nobody yet (LLD open point L-06): use the local copy named in the LLD. |
| Depends on | DealersPage (ST-TEN02-009-FE-03) |
| Test first | Component test: the route renders its feature component inside the shell and holds no logic. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/app/(console)/network/dealers/page.tsx` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks the whole screen; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-02 AddressMap (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/constants/addressMap.ts` (extend). Test file: `frontend/src/constants/addressMap.test.ts`. |
| Classes and methods | AddressMap: dealers |
| What to do | `dealers`: Return /network/dealers; every link to the page is built from this one value. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/constants/addressMap.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-03 DealersPage (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/dealers/components/DealersPage/` (new). Test file: `frontend/src/features/dealers/components/DealersPage/.test.ts`. |
| Classes and methods | DealersPage: render |
| What to do | `render`: Read page, search and filters from the address; call useDealers; show the table, the footer (Showing x to y of n dealers (a active, b inactive)) and the empty state; no figure is calculated on the page; the page number is a screen matter, the contract pages by cursor (point P-2)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useDealers (ST-TEN02-009-FE-09); DealersTable (ST-TEN02-009-FE-05); DealersFooter (ST-TEN02-009-FE-07); DealersService.list (ST-TEN02-009-FE-11) |
| Test first | Cases TC-TEN02-009-C01, TC-TEN02-009-C04, TC-TEN02-009-C05, TC-TEN02-009-E01, TC-TEN02-009-E02, TC-TEN02-009-E03, TC-TEN02-009-E04, TC-TEN02-009-J01, TC-TEN02-009-J02, TC-TEN02-009-J03, TC-TEN02-009-J04. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DealersPage/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Page title and the two buttons (Bulk upload, Add dealer); UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-009-C01, TC-TEN02-009-C04, TC-TEN02-009-C05, TC-TEN02-009-E01, TC-TEN02-009-E02, TC-TEN02-009-E03, TC-TEN02-009-E04, TC-TEN02-009-J01, TC-TEN02-009-J02, TC-TEN02-009-J03, TC-TEN02-009-J04). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-04 DealersSearchBar (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/DealersSearchBar/` (new). Test file: `frontend/src/features/dealers/components/DealersSearchBar/.test.ts`. |
| Classes and methods | DealersSearchBar: render |
| What to do | `render`:<br>1. Fields: search text, city, group, status; each change updates the address through the page and is parsed by dealerFilterSchema.<br>2. Wait a short time after typing before the call (suggested); show nothing marked as saved. |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DealersSearchBar/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Search box and filters; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-05 DealersTable (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/dealers/components/DealersTable/` (new). Test file: `frontend/src/features/dealers/components/DealersTable/.test.ts`. |
| Classes and methods | DealersTable: render |
| What to do | **Call OutputEncoder.render** (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) for control A03; do not rebuild it.<br>`render`: Show name, city, code and group through OutputEncoder.render (text, never markup); a row has QR code and Deactivate or Activate; an inactive row is highlighted |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); DealerStatusPill.render (ST-TEN02-009-FE-06) |
| Test first | Cases TC-TEN02-009-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DealersTable/` |
| OWASP | A03 · AC-SEC-TEN02-35-13 · A dealer name that holds a script string is shown as text on the list and the QR panel and does not run |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Dealers table (name, city, code, group, customers, status, QR code); No dealer found block; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-009-S01). The security test TC-TEN02-009-S01 of AC-SEC-TEN02-35-13 passes, and `@owasp A03 AC-SEC-TEN02-35-13` is in the class block of the pseudo-code; the class is not marked built before. The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-06 DealerStatusPill (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/DealerStatusPill/` (new). Test file: `frontend/src/features/dealers/components/DealerStatusPill/.test.ts`. |
| Classes and methods | DealerStatusPill: render |
| What to do | `render`:<br>1. Use the shared Pill when it exists (owned by nobody yet, L-06); otherwise a local copy named in the LLD.<br>2. The words come from UseText; colour is never the only signal (text is shown too). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DealerStatusPill/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Status badge; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-07 DealersFooter (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/DealersFooter/` (new). Test file: `frontend/src/features/dealers/components/DealersFooter/.test.ts`. |
| Classes and methods | DealersFooter: render |
| What to do | `render`:<br>1. Show 'Showing x to y of n dealers (a active, b inactive)' using the numbers the server sent; calculate nothing here.<br>2. No page numbers are offered (point P-2). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DealersFooter/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Footer counts; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-08 DeactivateDealerDialog (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/DeactivateDealerDialog/` (new). Test file: `frontend/src/features/dealers/components/DeactivateDealerDialog/.test.ts`. |
| Classes and methods | DeactivateDealerDialog: render |
| What to do | `render`: Say what happens to a scanning customer; on confirm call useDealerStatus; show the conflict or refusal errors of API-NET-04 and API-NET-05; the status changes on screen only after the server answers |
| Depends on | useDealerStatus (ST-TEN02-009-FE-10); DealersService.deactivate (ST-TEN02-009-FE-11) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/DeactivateDealerDialog/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states main, no-dealer-found, add-dealer, qr-code, inactive-dealer-scanned-by-a-customer; blocks Deactivate this dealer? dialog; UX cases UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-09 useDealers (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/hooks/useDealers.ts` (new). Test file: `frontend/src/features/dealers/hooks/useDealers.test.ts`. |
| Classes and methods | useDealers: query |
| What to do | `query`:<br>1. Call DealersService.list with the filters from the address; key = dealers plus the filters.<br>2. Return rows, counts and the cursor for the footer; the page does no counting. |
| Depends on | DealersService.list (ST-TEN02-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useDealers.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-10 useDealerStatus (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/hooks/useDealerStatus.ts` (new). Test file: `frontend/src/features/dealers/hooks/useDealerStatus.test.ts`. |
| Classes and methods | useDealerStatus: mutate |
| What to do | `mutate`:<br>1. Call DealersService.activate or deactivate with an Idempotency-Key; the row changes on screen only after the server answers.<br>2. Show the conflict (409) or refusal of the standard error body in the dialog. |
| Depends on | DealersService.activate (ST-TEN02-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useDealerStatus.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-11 DealersService (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/dealers/services/dealers.service.ts` (new). Test file: `frontend/src/features/dealers/services/dealers.service.test.ts`. |
| Classes and methods | DealersService: list, activate, deactivate, add, readQr |
| What to do | `list`: GET the dealers route (API-NET-01) with the filters through the shared api client; return typed rows and counts.<br>`activate`: POST the activate route (API-NET-05) with the dealer id and an Idempotency-Key; return the dealer.<br>`deactivate`: POST the deactivate route (API-NET-04) with the dealer id and an Idempotency-Key; return the dealer.<br>`add`: POST the dealers route (API-NET-02) with name, city, code, group and an Idempotency-Key; return the dealer.<br>`readQr`: GET the QR route (API-NET-06) with the dealer id; return name, city, address and the picture. |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the call goes through ApiClient with the right method, address and body; answers map to the contract. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/services/dealers.service.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-12 dealerFilterSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/schemas/dealerFilterSchema.ts` (new). Test file: `frontend/src/features/dealers/schemas/dealerFilterSchema.test.ts`. |
| Classes and methods | dealerFilterSchema: parse |
| What to do | `parse`:<br>1. Accept plain text up to the length limit and a status of active or inactive; an unknown value is dropped and the default is used.<br>2. The server checks again (StrictValidationPipe). |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/schemas/dealerFilterSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-009-FE-13 DealerTypes (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/types/dealer.types.ts` (new). Test file: `frontend/src/features/dealers/types/dealer.types.test.ts`. |
| Classes and methods | DealerTypes: (types) |
| What to do | 1. LLD says: (types)<br>2. Per the LLD slice 9: (types) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN02-009. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/types/dealer.types.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-main, UX-TEN-35-no-dealer-found, UX-TEN-35-add-dealer, UX-TEN-35-qr-code, UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-009-FE-01 | - | - | `frontend/src/app/(console)/network/dealers/page.tsx` | section 6, slice 9 |
| ST-TEN02-009-FE-02 | - | - | `frontend/src/constants/addressMap.ts` | section 6, slice 9 |
| ST-TEN02-009-FE-03 | AC-US-TEN02-009-01, AC-US-TEN02-009-02, AC-US-TEN02-009-03, AC-US-TEN02-009-04 | TC-TEN02-009-E01, TC-TEN02-009-J01, TC-TEN02-009-E02, TC-TEN02-009-J02, TC-TEN02-009-E03, TC-TEN02-009-J03, TC-TEN02-009-E04, TC-TEN02-009-J04, TC-TEN02-009-C01, TC-TEN02-009-C04, TC-TEN02-009-C05 | `frontend/src/features/dealers/components/DealersPage/` | section 6, slice 9 |
| ST-TEN02-009-FE-04 | - | - | `frontend/src/features/dealers/components/DealersSearchBar/` | section 6, slice 9 |
| ST-TEN02-009-FE-05 | AC-US-TEN02-009-05 | TC-TEN02-009-S01 | `frontend/src/features/dealers/components/DealersTable/` | section 6, slice 9 |
| ST-TEN02-009-FE-06 | - | - | `frontend/src/features/dealers/components/DealerStatusPill/` | section 6, slice 9 |
| ST-TEN02-009-FE-07 | - | - | `frontend/src/features/dealers/components/DealersFooter/` | section 6, slice 9 |
| ST-TEN02-009-FE-08 | - | - | `frontend/src/features/dealers/components/DeactivateDealerDialog/` | section 6, slice 9 |
| ST-TEN02-009-FE-09 | - | - | `frontend/src/features/dealers/hooks/useDealers.ts` | section 6, slice 9 |
| ST-TEN02-009-FE-10 | - | - | `frontend/src/features/dealers/hooks/useDealerStatus.ts` | section 6, slice 9 |
| ST-TEN02-009-FE-11 | - | - | `frontend/src/features/dealers/services/dealers.service.ts` | section 6, slice 9 |
| ST-TEN02-009-FE-12 | - | - | `frontend/src/features/dealers/schemas/dealerFilterSchema.ts` | section 6, slice 9 |
| ST-TEN02-009-FE-13 | - | - | `frontend/src/features/dealers/types/dealer.types.ts` | section 6, slice 9 |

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
| TBD-TEN02-04 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
