# Sub-tasks · US-TEN02-011 Customer sees that the dealer is not taking part (phase 2)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-011** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-011 Customer sees that the dealer is not taking part (phase 2) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Front end |
| Story size | Low |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 11; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an end-to-end test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | End-to-end (E) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-011-01 | AC-TEN02-35-22 | Given the dealer-inactive state, when the customer's screen shows it, then it reads 'This dealer is not taking part right now' with the line 'Please ask at the showroom, or scan the code of another dealer of the programme' (the HF page names the tenant), and the same in Hindi. | TC-TEN02-011-J01 | TC-TEN02-011-E01 | ST-TEN02-011-FE-01 |

The UX cases (one per state of the screen, at 390 px and 1440 px, English and Hindi) are owned by card ST-TEN02-011-FE-01:

| UX case | Screen and state | HF page |
|---|---|---|
| UX-TEN-35-inactive-dealer-scanned-by-a-customer | TEN-35-inactive Inactive dealer scanned by a customer | HF-TEN-35-dealers-and-qr-codes.html#inactive-dealer-scanned-by-a-customer |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

Nothing outside this story.

## 4. Work order (test first)

Start with card ST-TEN02-011-FE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-011-FE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-011-FE-02 | supporting unit test | DealerInactiveTextEn: (text) |
| 2 | ST-TEN02-011-FE-03 | supporting unit test | DealerInactiveTextHi: (text) |
| 3 | ST-TEN02-011-FE-01 | TC-TEN02-011-E01, TC-TEN02-011-J01 | DealerInactiveNotice: render |

## 5. The sub-tasks

### ST-TEN02-011-FE-01 DealerInactiveNotice (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/features/auth/components/DealerInactiveNotice/` (new). Test file: `frontend/src/features/auth/components/DealerInactiveNotice/.test.ts`. |
| Classes and methods | DealerInactiveNotice: render |
| What to do | `render`: Show the message from useText() in the chosen language inside AlertBanner (components/ui, LLD-EPIC-CUS-01; the welcome page already hides Get started), and ask the customer to speak to the showroom or use another dealer's code; no record is written and no dealer detail is shown<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | useText (resources) (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-TEN02-011-E01, TC-TEN02-011-J01. Component test (Vitest): each state of the screen with English and Hindi text. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/features/auth/components/DealerInactiveNotice/` |
| HF reference | HF-TEN-35-dealers-and-qr-codes.html; states inactive-dealer-scanned-by-a-customer; blocks Notice card with the message; UX cases UX-TEN-35-inactive-dealer-scanned-by-a-customer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-011-E01, TC-TEN02-011-J01). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-011-FE-02 DealerInactiveTextEn (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/en/dealer-inactive.json` (new). |
| Classes and methods | DealerInactiveTextEn: (text) |
| What to do | 1. LLD says: (text)<br>2. Per the LLD slice 11: (text) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-TEN02-011. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/resources/en/dealer-inactive.json` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-011-FE-03 DealerInactiveTextHi (phase 2)

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `frontend/src/resources/hi/dealer-inactive.json` (new). |
| Classes and methods | DealerInactiveTextHi: (text) |
| What to do | 1. LLD says: (text)<br>2. Per the LLD slice 11: (text) |
| Depends on | none (can start at once) |
| Test first | Unit test: every key exists in English and Hindi. No case id of its own: it carries US-TEN02-011. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/frontend/src/resources/hi/dealer-inactive.json` |
| HF reference | No drawing of its own (logic or shared helper): proved through the UX cases of the screen it serves (HF-TEN-35-dealers-and-qr-codes.html; UX-TEN-35-inactive-dealer-scanned-by-a-customer) |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). The UX test of its states passes (or an accepted difference is recorded). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-011-FE-01 | AC-US-TEN02-011-01 | TC-TEN02-011-E01, TC-TEN02-011-J01 | `frontend/src/features/auth/components/DealerInactiveNotice/` | section 6, slice 11 |
| ST-TEN02-011-FE-02 | - | - | `frontend/src/resources/en/dealer-inactive.json` | section 6, slice 11 |
| ST-TEN02-011-FE-03 | - | - | `frontend/src/resources/hi/dealer-inactive.json` | section 6, slice 11 |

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
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
