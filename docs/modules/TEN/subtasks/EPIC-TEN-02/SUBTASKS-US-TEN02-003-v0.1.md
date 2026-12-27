# Sub-tasks · US-TEN02-003 Platform switches a dealer on or off (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-003 Platform switches a dealer on or off (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 7 (4 security) |
| Contracts | API-NET-04, API-NET-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-003-01 | AC-TEN02-35-14 | Given an active dealer, when the Tenant Administrator deactivates it (API-NET-04), then its status becomes Inactive, its customers and records stay, and an audit entry is written. | TC-TEN02-003-J01 | TC-TEN02-003-P01 | ST-TEN02-003-BE-02, ST-TEN02-003-BE-03 |
| AC-US-TEN02-003-02 | AC-TEN02-35-15 | Given an inactive dealer, when the Tenant Administrator activates it (API-NET-05), then its status becomes Active and its QR code works again. | TC-TEN02-003-J02 | TC-TEN02-003-P02 | ST-TEN02-003-BE-02, ST-TEN02-003-BE-03 |
| AC-US-TEN02-003-03 | AC-TEN02-35-16 | Given a dealer already in the asked state, when the same deactivate or activate is requested, then the state does not change and the caller gets a clear conflict answer. | TC-TEN02-003-J03 | TC-TEN02-003-P03 | ST-TEN02-003-BE-02, ST-TEN02-003-BE-03 |
| AC-US-TEN02-003-04 | AC-SEC-TEN02-35-01 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-003-S01 (security) | - |  |
| AC-US-TEN02-003-05 | AC-SEC-TEN02-35-02 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-003-S02 (security) | - |  |
| AC-US-TEN02-003-06 | AC-SEC-TEN02-35-07 | Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | TC-TEN02-003-S03 (security) | - |  |
| AC-US-TEN02-003-07 | AC-SEC-TEN02-35-11 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-003-S04 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-04 | TC-TEN02-003-C04 | ST-TEN02-003-BE-03 |
| API-NET-05 | TC-TEN02-003-C05 | ST-TEN02-003-BE-03 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN02-003-BE-02 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN02-003-BE-03 |
| IllegalTransitionException | ST-PLT01-005-BE-06 | ST-TEN02-003-BE-01, ST-TEN02-003-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-003-BE-03 |
| StatusTransitionPolicy | ST-PLT01-005-BE-01 | ST-TEN02-003-BE-01, ST-TEN02-003-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN02-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerRepository | ST-TEN02-001-BE-04 | ST-TEN02-003-BE-02 |

## 4. Work order (test first)

Start with card ST-TEN02-003-BE-03: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-003-BE-03 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-003-BE-01 | supporting unit test | DealerStatusTransitions: table |
| 2 | ST-TEN02-003-BE-02 | TC-TEN02-003-J01, TC-TEN02-003-J02, TC-TEN02-003-J03 | DealerStatusService: activate, deactivate |
| 3 | ST-TEN02-003-BE-03 | TC-TEN02-003-P01, TC-TEN02-003-P02, TC-TEN02-003-P03, TC-TEN02-003-C04, TC-TEN02-003-C05 | DealerStatusController: deactivate, activate |

## 5. The sub-tasks

### ST-TEN02-003-BE-01 DealerStatusTransitions

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/policies/dealer-status-transitions.ts` (new). Test file: `backend/libs/dealers/src/policies/dealer-status-transitions.spec.ts`. |
| Classes and methods | DealerStatusTransitions: table |
| What to do | `table`: Return: Active to Inactive and Inactive to Active; every other pair, including a repeat of the same state, is refused by StatusTransitionPolicy.assertAllowed with IllegalTransitionException (409). |
| Depends on | StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN02-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-status-transitions.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-003-BE-02 DealerStatusService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/services/dealer-status.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-status.service.spec.ts`. |
| Classes and methods | DealerStatusService: activate, deactivate |
| What to do | `activate`:<br>1. Read the dealer of the tenant; check the step Inactive to Active against DealerStatusTransitions.table (StatusTransitionPolicy.assertAllowed; a repeat is IllegalTransitionException, 409).<br>2. In one transaction (TransactionHelper.run) set the status with DealerRepository.setStatus and write the audit entry with from and to (AuditWriter.record); return the dealer.<br>3. No customer record is touched.<br>`deactivate`: Read the dealer of the tenant; check the step against the table (StatusTransitionPolicy.assertAllowed(DealerStatusTransitions.table, from, to); a repeat of the same state is IllegalTransitionException, 409); in one transaction set the status and write the audit entry with from and to (AuditWriter.record); return the dealer. The QR code keeps working: the welcome entry now shows the inactive state; no customer record is touched |
| Depends on | DealerRepository.setStatus (ST-TEN02-001-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DealerStatusTransitions.table (ST-TEN02-003-BE-01); IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06) |
| Test first | Cases TC-TEN02-003-J01, TC-TEN02-003-J02, TC-TEN02-003-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-status.service.ts` |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN02-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-003-J01, TC-TEN02-003-J02, TC-TEN02-003-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-003-BE-03 DealerStatusController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/dealers/dealer-status.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/dealers/dealer-status.controller.spec.ts`. |
| Classes and methods | DealerStatusController: deactivate, activate |
| What to do | `deactivate`: Role check; repeat key gives the first answer; the dealer id in the path is looked up inside the tenant only<br>`activate`: Role check; repeat key gives the first answer; the dealer id in the path is looked up inside the tenant only<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); DealerStatusService (ST-TEN02-003-BE-02) |
| Test first | Cases TC-TEN02-003-C04, TC-TEN02-003-C05, TC-TEN02-003-P01, TC-TEN02-003-P02, TC-TEN02-003-P03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-status.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-TEN02-35-01; AC-SEC-TEN02-35-02; AC-SEC-TEN02-35-07; AC-SEC-TEN02-35-11 · Also proved here, built in another card: AC-SEC-TEN02-35-01 Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry (built in ST-TEN02-001-BE-13, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-02 A dealer id or code of another tenant is neither returned nor changed (answered as not found) (built in ST-TEN02-001-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-07 Create, activate or deactivate sent twice has no second effect (built in ST-TEN02-002-BE-09, Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-11 Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result (built in ST-TEN02-002-BE-04, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-003-C04, TC-TEN02-003-C05, TC-TEN02-003-P01, TC-TEN02-003-P02, TC-TEN02-003-P03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-003-BE-01 | - | - | `backend/libs/dealers/src/policies/dealer-status-transitions.ts` | section 6, slice 3 |
| ST-TEN02-003-BE-02 | AC-US-TEN02-003-01, AC-US-TEN02-003-02, AC-US-TEN02-003-03 | TC-TEN02-003-J01, TC-TEN02-003-J02, TC-TEN02-003-J03 | `backend/libs/dealers/src/services/dealer-status.service.ts` | section 6, slice 3 |
| ST-TEN02-003-BE-03 | AC-US-TEN02-003-01, AC-US-TEN02-003-02, AC-US-TEN02-003-03 | TC-TEN02-003-P01, TC-TEN02-003-P02, TC-TEN02-003-P03, TC-TEN02-003-C04, TC-TEN02-003-C05 | `backend/apps/admin-api/src/controllers/dealers/dealer-status.controller.ts` | section 6, slice 3 |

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
