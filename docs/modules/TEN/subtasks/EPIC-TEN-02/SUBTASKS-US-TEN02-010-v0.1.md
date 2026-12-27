# Sub-tasks · US-TEN02-010 Tenant administrator adds a dealer and prints its QR code (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-010** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-010 Tenant administrator adds a dealer and prints its QR code (phase 2) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Front end |
| Story size | High |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 10; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 4 (1 security) |
| Contracts | API-NET-02, API-NET-06 |
| Items decided later (TBD) | TBD-TEN02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-010-01 | AC-TEN02-35-11 | Given the add panel is open, when it is shown, then it asks for Dealer name, City, Dealer code (with the sample format) and Group, marks name, city and code as required, and offers Cancel and Save and show QR code. | TC-TEN02-010-J01 | TC-TEN02-010-E01 | ST-TEN02-010-FE-01 |
| AC-US-TEN02-010-02 | AC-TEN02-35-12 | Given the add panel is saved successfully, when the dealer exists, then the QR code panel of that dealer opens at once. | TC-TEN02-010-J02 | TC-TEN02-010-E02 | ST-TEN02-010-FE-01 |
| AC-US-TEN02-010-03 | AC-TEN02-35-20 | Given the QR code panel, when it is shown, then it shows the dealer name, city and code, the QR picture, the web address, and the buttons Print and Download. | TC-TEN02-010-J03 | TC-TEN02-010-E03 | ST-TEN02-010-FE-01 |
| AC-US-TEN02-010-04 | AC-SEC-TEN02-35-13 | Given a dealer name that holds a script string, when the list or the QR panel shows it, then it is shown as text and does not run. | TC-TEN02-010-S01 (security) | - | ST-TEN02-010-FE-01, ST-TEN02-010-FE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-02 | TC-TEN02-010-C02 | ST-TEN02-010-FE-01 |
| API-NET-06 | TC-TEN02-010-C06 | ST-TEN02-010-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN02-010-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-35-add-dealer | TEN-35-add Dealers and QR codes, add dealer | HF-TEN-35-dealers-and-qr-codes.html#add-dealer |
| UX-TEN-35-qr-code | TEN-35-qr Dealers and QR codes, QR code of a dealer | HF-TEN-35-dealers-and-qr-codes.html#qr-code |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| OutputEncoder | ST-PLT01-003-FE-01 | ST-TEN02-010-FE-02, ST-TEN02-010-FE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CreateDealerDto | ST-TEN02-002-BE-05 | ST-TEN02-010-FE-07 |
| DealersService | ST-TEN02-009-FE-11 | ST-TEN02-010-FE-05, ST-TEN02-010-FE-06 |

## 4. Work order (test first)

Start with card ST-TEN02-010-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-010-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-010-FE-08 | supporting unit test | DealersConstants: (constants) |
| 2 | ST-TEN02-010-FE-07 | supporting unit test | dealerSchema: parse |
| 3 | ST-TEN02-010-FE-05 | supporting unit test | useAddDealer: mutate |
| 4 | ST-TEN02-010-FE-06 | supporting unit test | useDealerQr: query |
| 5 | ST-TEN02-010-FE-01 | TC-TEN02-010-E01, TC-TEN02-010-J01, TC-TEN02-010-E02, TC-TEN02-010-J02, TC-TEN02-010-E03, TC-TEN02-010-J03, TC-TEN02-010-S01, TC-TEN02-010-C02, TC-TEN02-010-C06 | AddDealerPanel: render |
| 6 | ST-TEN02-010-FE-02 | TC-TEN02-010-S01 | QrPanel: render |
| 7 | ST-TEN02-010-FE-03 | supporting unit test | QrPrintSheet: render, print |
| 8 | ST-TEN02-010-FE-04 | supporting unit test | BulkUploadPanel: render |

## 5. The sub-tasks

### ST-TEN02-010-FE-01 AddDealerPanel (phase 2)

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `frontend/src/features/dealers/components/AddDealerPanel/` (new). Test file: `frontend/src/features/dealers/components/AddDealerPanel/.test.ts`. |
| Classes and methods | AddDealerPanel: render |
| What to do | `render`: Form with react-hook-form and dealerSchema (name, city, code, group); on Save call useAddDealer (API-NET-02) and then useDealerQr (API-NET-06) in one tap; on any failure the panel stays open with the typed values and shows each field error<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useAddDealer (ST-TEN02-010-FE-05); useDealerQr (ST-TEN02-010-FE-06); dealerSchema.parse (ST-TEN02-010-FE-07) |
| Test first | Cases TC-TEN02-010-C02, TC-TEN02-010-C06, TC-TEN02-010-E01, TC-TEN02-010-E02, TC-TEN02-010-E03, TC-TEN02-010-J01, TC-TEN02-010-J02, TC-TEN02-010-J03, TC-TEN02-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/AddDealerPanel/` |
| OWASP | A03 · AC-SEC-TEN02-35-13 · Also proved here, built in another card: AC-SEC-TEN02-35-13 A dealer name that holds a script string is shown as text on the list and the QR panel and does not run (built in ST-TEN02-009-FE-05, Reuse OutputEncoder.render (LLD-EPIC-PLT-01)) |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states add-dealer, qr-code; blocks Add dealer drawer (name, city, code, group); UX cases UX-TEN-35-add-dealer, UX-TEN-35-qr-code |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-010-C02, TC-TEN02-010-C06, TC-TEN02-010-E01, TC-TEN02-010-E02, TC-TEN02-010-E03, TC-TEN02-010-J01, TC-TEN02-010-J02, TC-TEN02-010-J03, TC-TEN02-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-02 QrPanel (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/QrPanel/` (new). Test file: `frontend/src/features/dealers/components/QrPanel/.test.ts`. |
| Classes and methods | QrPanel: render |
| What to do | `render`: Show dealer name, city, address and picture; the name and address are shown as text through OutputEncoder.render; Print opens QrPrintSheet; Download saves the picture |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); QrPrintSheet.print (ST-TEN02-010-FE-03) |
| Test first | Cases TC-TEN02-010-S01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/QrPanel/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states add-dealer, qr-code; blocks QR code drawer (name, link, Print, Download); UX cases UX-TEN-35-add-dealer, UX-TEN-35-qr-code |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-010-S01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-03 QrPrintSheet (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/QrPrintSheet/` (new). Test file: `frontend/src/features/dealers/components/QrPrintSheet/.test.ts`. |
| Classes and methods | QrPrintSheet: render, print |
| What to do | `render`: Show the dealer name, the address and the QR picture at print size; all text is shown through OutputEncoder.render.<br>`print`: Call the browser print on the sheet only; no data is sent anywhere. |
| Depends on | OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/QrPrintSheet/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states add-dealer, qr-code; blocks QR code drawer (name, link, Print, Download); UX cases UX-TEN-35-add-dealer, UX-TEN-35-qr-code |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-04 BulkUploadPanel (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/components/BulkUploadPanel/` (new). Test file: `frontend/src/features/dealers/components/BulkUploadPanel/.test.ts`. |
| Classes and methods | BulkUploadPanel: render |
| What to do | `render`:<br>1. The HF page draws it as not part of the first release: show the drawer with the sample file link and a note that it is not available yet.<br>2. No call is made until the status contract exists (point P-9). |
| Depends on | none (can start at once) |
| Test first | Component test (Vitest): each state of the screen with English and Hindi text. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/components/BulkUploadPanel/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states add-dealer, qr-code; blocks Bulk upload drawer; UX cases UX-TEN-35-add-dealer, UX-TEN-35-qr-code |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-05 useAddDealer (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/hooks/useAddDealer.ts` (new). Test file: `frontend/src/features/dealers/hooks/useAddDealer.test.ts`. |
| Classes and methods | useAddDealer: mutate |
| What to do | `mutate`:<br>1. Call DealersService.add with a new Idempotency-Key per attempt, reused when the same attempt is retried.<br>2. On success refresh the dealer list key; on failure keep the typed values and return the field errors of the standard error body. |
| Depends on | DealersService.add (ST-TEN02-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useAddDealer.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-add-dealer, UX-TEN-35-qr-code) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-06 useDealerQr (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/hooks/useDealerQr.ts` (new). Test file: `frontend/src/features/dealers/hooks/useDealerQr.test.ts`. |
| Classes and methods | useDealerQr: query |
| What to do | `query`:<br>1. Call DealersService.readQr with the dealer id; keep the answer only while the panel is open.<br>2. The token is in the address; do not write it to local storage or a log. |
| Depends on | DealersService.readQr (ST-TEN02-009-FE-11) |
| Test first | Unit test (Vitest): loading, success and each error state. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/hooks/useDealerQr.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-add-dealer, UX-TEN-35-qr-code) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-07 dealerSchema (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/schemas/dealerSchema.ts` (new). Test file: `frontend/src/features/dealers/schemas/dealerSchema.test.ts`. |
| Classes and methods | dealerSchema: parse |
| What to do | `parse`:<br>1. Name, city, code and group are plain text within the same length limits as CreateDealerDto; each wrong field gives its own message.<br>2. The server checks again; its field errors are shown when they differ. |
| Depends on | CreateDealerDto (ST-TEN02-002-BE-05) |
| Test first | Unit test (Vitest): good and bad values with the exact field messages. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/schemas/dealerSchema.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-add-dealer, UX-TEN-35-qr-code) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-010-FE-08 DealersConstants (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/dealers/constants/dealers.constants.ts` (new). Test file: `frontend/src/features/dealers/constants/dealers.constants.test.ts`. |
| Classes and methods | DealersConstants: (constants) |
| What to do | 1. LLD says: (constants)<br>2. Per the LLD slice 10: (constants) |
| Depends on | none (can start at once) |
| Test first | Unit test (Vitest): the helper does what its pseudo-code says. No case id of its own: it carries US-TEN02-010. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/dealers/constants/dealers.constants.ts` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-add-dealer, UX-TEN-35-qr-code) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-010-FE-01 | AC-US-TEN02-010-01, AC-US-TEN02-010-02, AC-US-TEN02-010-03, AC-US-TEN02-010-04 | TC-TEN02-010-E01, TC-TEN02-010-J01, TC-TEN02-010-E02, TC-TEN02-010-J02, TC-TEN02-010-E03, TC-TEN02-010-J03, TC-TEN02-010-S01, TC-TEN02-010-C02, TC-TEN02-010-C06 | `frontend/src/features/dealers/components/AddDealerPanel/` | section 6, slice 10 |
| ST-TEN02-010-FE-02 | AC-US-TEN02-010-04 | TC-TEN02-010-S01 | `frontend/src/features/dealers/components/QrPanel/` | section 6, slice 10 |
| ST-TEN02-010-FE-03 | - | - | `frontend/src/features/dealers/components/QrPrintSheet/` | section 6, slice 10 |
| ST-TEN02-010-FE-04 | - | - | `frontend/src/features/dealers/components/BulkUploadPanel/` | section 6, slice 10 |
| ST-TEN02-010-FE-05 | - | - | `frontend/src/features/dealers/hooks/useAddDealer.ts` | section 6, slice 10 |
| ST-TEN02-010-FE-06 | - | - | `frontend/src/features/dealers/hooks/useDealerQr.ts` | section 6, slice 10 |
| ST-TEN02-010-FE-07 | - | - | `frontend/src/features/dealers/schemas/dealerSchema.ts` | section 6, slice 10 |
| ST-TEN02-010-FE-08 | - | - | `frontend/src/features/dealers/constants/dealers.constants.ts` | section 6, slice 10 |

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
| TBD-TEN02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
