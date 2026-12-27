# Sub-tasks · US-TEN02-006 Platform shows a dealer only its own customers and figures (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-006 Platform shows a dealer only its own customers and figures (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 1 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN02-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-006-01 | AC-TEN02-35-26 | Given a Dealer Administrator (a later role), when they ask for customers, coupons or figures, then only those of their own dealer are returned. | TC-TEN02-006-J01 | TC-TEN02-006-P01 | ST-TEN02-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN02-006-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-006-BE-01 |

## 4. Work order (test first)

Start with card ST-TEN02-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-006-BE-01 | TC-TEN02-006-J01, TC-TEN02-006-P01 | DealerScopeFilter: apply |

## 5. The sub-tasks

### ST-TEN02-006-BE-01 DealerScopeFilter

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/database/src/utils/dealer-scope-filter.util.ts` (new). Test file: `backend/libs/database/src/utils/dealer-scope-filter.util.spec.ts`. |
| Classes and methods | DealerScopeFilter: apply |
| What to do | `apply`: Read the dealer id from the verified caller (RouteGuard.readCaller), never from the request; add dealer_id = :id next to the tenant filter (BaseModel.forTenant); a record outside it is returned as not found; no controller or contract: the rule is used by the reads of other epics (TBD-TEN02-05 for the dealer role)<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.readCaller (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-TEN02-006-J01, TC-TEN02-006-P01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/database/src/utils/dealer-scope-filter.util.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-006-J01, TC-TEN02-006-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-006-BE-01 | AC-US-TEN02-006-01 | TC-TEN02-006-J01, TC-TEN02-006-P01 | `backend/libs/database/src/utils/dealer-scope-filter.util.ts` | section 6, slice 6 |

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
| P-3 | Platform additions requested by this epic: DealerScopeFilter in libs/database, and note that LLD-EPIC-DLR-01 holds the test DealerScopeProbe and the dealer reader DealerScope | {blue}Add the filter to the platform register; the rule is used by customer, coupon and figure reads{/blue} | open |
| TBD-TEN02-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
