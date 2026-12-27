# Sub-tasks · US-TEN02-008 Customer scan of a dealer QR code lands on the right dealer or on the inactive message (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-008 Customer scan of a dealer QR code lands on the right dealer or on the inactive message (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Integration (back-end classes) |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 1 |
| Acceptance criteria | 4 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN02-07 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-008-01 | AC-TEN02-35-19 | Given the QR code of dealer A, when it is scanned, then the customer lands in the programme with dealer A already chosen and tenant look, and no other dealer is chosen. | - | TC-TEN02-008-P01 | ST-TEN02-008-IN-01 |
| AC-US-TEN02-008-02 | AC-TEN02-35-21 | Given a dealer that is Inactive, when a customer scans its QR code, then the welcome screen answers with the dealer-inactive state, nothing is registered, and existing records of the dealer stay. | - | TC-TEN02-008-P02 | ST-TEN02-008-IN-01 |
| AC-US-TEN02-008-03 | AC-TEN02-X-01 | Given the programme is opened by scanning a dealer's QR code on a phone, tablet or computer, when the page loads, then the responsive web application opens in the browser with no app to install and with the dealer chosen. | - | TC-TEN02-008-P03 | ST-TEN02-008-IN-01 |
| AC-US-TEN02-008-04 | AC-TEN02-X-04 | Given a customer signs in on the kiosk and later on a phone with the same account, when progress is read, then the same progress is shown on both. | - | TC-TEN02-008-P04 | ST-TEN02-008-IN-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerCommandService | ST-TEN02-002-BE-04 | ST-TEN02-008-IN-01 |
| DealerStatusService | ST-TEN02-003-BE-02 | ST-TEN02-008-IN-01 |
| DealerTokenService | ST-TEN02-004-BE-01 | ST-TEN02-008-IN-01 |
| DealerQrService | ST-TEN02-004-BE-07 | ST-TEN02-008-IN-01 |

## 4. Work order (test first)

Start with card ST-TEN02-008-IN-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-008-IN-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-008-IN-01 | TC-TEN02-008-E01, TC-TEN02-008-P01, TC-TEN02-008-E02, TC-TEN02-008-P02, TC-TEN02-008-E03, TC-TEN02-008-P03, TC-TEN02-008-E04, TC-TEN02-008-P04 | DealerQrScanJourney: run |

## 5. The sub-tasks

### ST-TEN02-008-IN-01 DealerQrScanJourney

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/e2e/dealer-qr-scan.journey.ts` (new). Test file: `backend/tests/e2e/dealer-qr-scan.journey.spec.ts`. |
| Classes and methods | DealerQrScanJourney: run |
| What to do | `run`: Make a dealer and read its QR code (API-NET-02, API-NET-06); open the address at phone width and kiosk width and check the dealer name and the tenant look; switch the dealer off (API-NET-04) and open the address again: inactive state, no record written; sign in on one device and open on another with the same account (progress across devices, TBD-TEN02-07); change one character of the token: the welcome screen refuses it<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | DealerCommandService.create (ST-TEN02-002-BE-04); DealerQrService.read (ST-TEN02-004-BE-07); DealerStatusService.deactivate (ST-TEN02-003-BE-02); DealerTokenService.verify (ST-TEN02-004-BE-01) |
| Test first | Cases TC-TEN02-008-E01, TC-TEN02-008-E02, TC-TEN02-008-E03, TC-TEN02-008-E04, TC-TEN02-008-P01, TC-TEN02-008-P02, TC-TEN02-008-P03, TC-TEN02-008-P04. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/tests/e2e/dealer-qr-scan.journey.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-008-E01, TC-TEN02-008-E02, TC-TEN02-008-E03, TC-TEN02-008-E04, TC-TEN02-008-P01, TC-TEN02-008-P02, TC-TEN02-008-P03, TC-TEN02-008-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-008-IN-01 | AC-US-TEN02-008-01, AC-US-TEN02-008-02, AC-US-TEN02-008-03, AC-US-TEN02-008-04 | TC-TEN02-008-E01, TC-TEN02-008-P01, TC-TEN02-008-E02, TC-TEN02-008-P02, TC-TEN02-008-E03, TC-TEN02-008-P03, TC-TEN02-008-E04, TC-TEN02-008-P04 | `backend/tests/e2e/dealer-qr-scan.journey.ts` | section 6, slice 8 |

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
| TBD-TEN02-07 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
