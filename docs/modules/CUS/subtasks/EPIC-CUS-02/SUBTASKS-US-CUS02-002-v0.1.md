# Sub-tasks · US-CUS02-002 Platform ends the session and saves progress first

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-002 Platform ends the session and saves progress first |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 2 |
| Acceptance criteria | 9 (4 security) |
| Contracts | API-AUTH-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-002-01 | AC-CUS-20-06 | Given the customer confirmed Exit session, when the end call arrives, then the session is ended on the server in the same way as the idle time-out and the access and refresh values stop working; the screen has already saved the progress (AC-CUS-02-X-06). | TC-CUS02-002-J01 | TC-CUS02-002-P01 | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-02 | AC-CUS-21-04 | Given the customer tapped Exit session in the notice, when the end call arrives, then the session ends at once on the server. | TC-CUS02-002-J02 | TC-CUS02-002-P02 | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-03 | AC-CUS-21-05 | Given the counter reached zero with no answer, when the end call arrives, then the session ends on the server in the same way. | TC-CUS02-002-J03 | TC-CUS02-002-P03 | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-04 | AC-CUS-21-10 | Given the server could not be reached when the counter reached zero, when the connection works again, then the end call is made again and succeeds once; a repeat has no second effect. | TC-CUS02-002-J04 | TC-CUS02-002-P04 | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-05 | AC-CUS-02-X-06 | Given a customer exits from the menu, from the notice or by the counter, when the session closes, then the end of the session is only accepted after the screen has saved the progress; nothing saved is removed by the end. | TC-CUS02-002-J05 | TC-CUS02-002-P05 | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-06 | AC-SEC-CUS-20-01 | Given a customer who ends the session from the menu, when the same access token or refresh value is used afterwards, then the server refuses it with the standard error and an audit entry for the session end exists. | TC-CUS02-002-S01 (security) | - | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-07 | AC-SEC-CUS-20-03 | Given Exit session is sent twice (double tap or retry with the same idempotency key), when the second request arrives, then it has no second effect and the customer still sees the session-ended result. | TC-CUS02-002-S02 (security) | - | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-08 | AC-SEC-CUS-22-02 | Given a session that has ended on one device, when the revoked token is used from another device, then it is refused; signing in again issues a new session value. | TC-CUS02-002-S03 (security) | - | ST-CUS02-002-BE-01 |
| AC-US-CUS02-002-09 | AC-SEC-CUS-22-03 | Given the end of a session is logged, when the log of the test run is scanned, then no mobile number or name appears in clear text. | TC-CUS02-002-S04 (security) | - | ST-CUS02-002-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-05 | TC-CUS02-002-C05 | ST-CUS02-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS02-002-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS02-002-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS02-002-BE-01 |
| Session | ST-PLT01-010-BE-05 | ST-CUS02-002-BE-02 |
| SessionCookieWriter | ST-PLT01-010-BE-07 | ST-CUS02-002-BE-01 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-CUS02-002-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS02-002-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS02-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-002-BE-01 | TC-CUS02-002-J01, TC-CUS02-002-P01, TC-CUS02-002-J02, TC-CUS02-002-P02, TC-CUS02-002-J03, TC-CUS02-002-P03, TC-CUS02-002-J04, TC-CUS02-002-P04, TC-CUS02-002-J05, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03, TC-CUS02-002-C05 | SessionEndController: end |
| 2 | ST-CUS02-002-BE-02 | TC-CUS02-002-S04 | SessionEndJourney: walkThrough, scanLogs |

## 5. The sub-tasks

### ST-CUS02-002-BE-01 SessionEndController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/identity/session-end.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/session-end.controller.spec.ts`. |
| Classes and methods | SessionEndController: end |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call SessionEnd.end** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>**Call SessionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A07; do not rebuild it.<br>`end`:<br>1. Signed-in route (SessionGuard, RouteGuard).<br>2. IdempotencyInterceptor: a double tap or retry with the same key has no second effect and the customer still sees the ended result.<br>3. CustomerSessionService.end(session, reason exit) of LLD-EPIC-CUS-01: SessionEnd.end revokes the session and its family, removes it from the active list and writes the audit entry in one transaction.<br>4. SessionCookieWriter.clear on the answer; 204 no body.<br>5. The end never touches a progress row: progress was saved by the screen before the call.<br>6. A later call with the old access or refresh value is refused (SessionGuard), also from another device.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); CustomerSessionService.end (owner epic or framework; use the stand-in port until it exists); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionCookieWriter.clear (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) |
| Test first | Cases TC-CUS02-002-C05, TC-CUS02-002-J01, TC-CUS02-002-J02, TC-CUS02-002-J03, TC-CUS02-002-J04, TC-CUS02-002-J05, TC-CUS02-002-P01, TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-P04, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.ts` |
| OWASP | A04, A07 · AC-SEC-CUS-20-01; AC-SEC-CUS-20-03; AC-SEC-CUS-22-02 · Exit sent twice has no second effect and the customer still sees the ended result; After exit the same access or refresh value is refused and an audit entry for the end exists; A revoked token used from another device is refused; signing in again issues a new session value |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-002-C05, TC-CUS02-002-J01, TC-CUS02-002-J02, TC-CUS02-002-J03, TC-CUS02-002-J04, TC-CUS02-002-J05, TC-CUS02-002-P01, TC-CUS02-002-P02, TC-CUS02-002-P03, TC-CUS02-002-P04, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03). The security test TC-CUS02-002-S01 of AC-SEC-CUS-20-01 passes, and `@owasp A07 AC-SEC-CUS-20-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-002-S02 of AC-SEC-CUS-20-03 passes, and `@owasp A04 AC-SEC-CUS-20-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-002-S03 of AC-SEC-CUS-22-02 passes, and `@owasp A07 AC-SEC-CUS-22-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-002-BE-02 SessionEndJourney

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/e2e/session-end.e2e.ts` (new). Test file: `backend/tests/e2e/session-end.e2e.spec.ts`. |
| Classes and methods | SessionEndJourney: walkThrough, scanLogs |
| What to do | **Call LogMasker.mask** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) for control A09; do not rebuild it.<br>`walkThrough`:<br>1. Sign in a test customer, open the menu, choose Exit session and confirm.<br>2. Assert the progress is saved, the session is ended and revoked, and Session ended is shown.<br>3. Press Back: assert no earlier screen or detail is shown (WF-20, WF-21, WF-22).<br>`scanLogs`: Run the exit, notice and counter journeys, then scan the test-run log: no mobile number or name in the clear. |
| Depends on | LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05) |
| Test first | Cases TC-CUS02-002-S04. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/e2e/session-end.e2e.ts` |
| OWASP | A09 · AC-SEC-CUS-22-03 · The log of the end-of-session test run has no mobile number or name in the clear |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-002-S04). The security test TC-CUS02-002-S04 of AC-SEC-CUS-22-03 passes, and `@owasp A09 AC-SEC-CUS-22-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-002-BE-01 | AC-US-CUS02-002-01, AC-US-CUS02-002-02, AC-US-CUS02-002-03, AC-US-CUS02-002-04, AC-US-CUS02-002-05, AC-US-CUS02-002-06, AC-US-CUS02-002-07, AC-US-CUS02-002-08 | TC-CUS02-002-J01, TC-CUS02-002-P01, TC-CUS02-002-J02, TC-CUS02-002-P02, TC-CUS02-002-J03, TC-CUS02-002-P03, TC-CUS02-002-J04, TC-CUS02-002-P04, TC-CUS02-002-J05, TC-CUS02-002-P05, TC-CUS02-002-S01, TC-CUS02-002-S02, TC-CUS02-002-S03, TC-CUS02-002-C05 | `backend/apps/customer-api/src/controllers/identity/session-end.controller.ts` | section 6, slice 2 |
| ST-CUS02-002-BE-02 | AC-US-CUS02-002-09 | TC-CUS02-002-S04 | `backend/tests/e2e/session-end.e2e.ts` | section 6, slice 2 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
