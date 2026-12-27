# Sub-tasks · US-CUS02-003 Platform ends a quiet session on its own and renews the token

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-003 Platform ends a quiet session on its own and renews the token |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-AUTH-04, API-AUTH-06 |
| Items decided later (TBD) | TBD-CUS02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-003-01 | AC-CUS-02-X-05 | Given the session-cleanup job runs every 15 minutes, when it finds a session beyond the idle limit, then it ends it in the same way as the idle timeout. | TC-CUS02-003-J01 | TC-CUS02-003-P01 | ST-CUS02-003-BE-01, ST-CUS02-003-BE-02 |
| AC-US-CUS02-003-02 | AC-SEC-CUS-21-01 | Given a session that has been idle longer than the limit, when any request arrives with its token (even if the kiosk timer did not run), then the server refuses it with the standard error; the limit does not depend on the browser timer. | TC-CUS02-003-S01 (security) | - | ST-CUS02-003-BE-02 |
| AC-US-CUS02-003-03 | AC-SEC-CUS-21-02 | Given a session that ends by idle time-out, when it ends, then it is revoked, removed from the customer's active sessions and an audit entry with who, what, when and result is written. | TC-CUS02-003-S02 (security) | - | ST-CUS02-003-BE-06 |
| AC-US-CUS02-003-04 | AC-SEC-CUS-21-04 | Given the session service fails when the idle check is made, when the request is handled, then it is refused with the standard error and never allowed. | TC-CUS02-003-S03 (security) | - | ST-CUS02-003-BE-02 |
| {blue}AC-US-CUS02-003-05{/blue} | AC-CUS-21-01 | {blue}Given a signed-in customer on a kiosk, when 90 seconds pass without touch or voice, then the server side of the notice holds: the session is still valid for the notice time and is ended when that time has passed (the notice itself is shown by US-CUS02-008).{/blue} | TC-CUS02-003-J02 | TC-CUS02-003-P02 | ST-CUS02-003-BE-01, ST-CUS02-003-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-04 | TC-CUS02-003-C04 | ST-CUS02-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessTokenService | ST-PLT01-010-BE-01 | ST-CUS02-003-BE-03 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS02-003-BE-02 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS02-003-BE-03 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS02-003-BE-03 |
| RefreshReuseException | ST-PLT01-010-BE-11 | ST-CUS02-003-BE-03 |
| RefreshRotation | ST-PLT01-010-BE-03 | ST-CUS02-003-BE-03 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-CUS02-003-BE-04 |
| SessionCookieWriter | ST-PLT01-010-BE-07 | ST-CUS02-003-BE-03 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-CUS02-003-BE-06 |
| SessionExpiredException | ST-PLT01-010-BE-10 | ST-CUS02-003-BE-02, ST-CUS02-003-BE-04 |
| SessionService | ST-PLT01-010-BE-02 | ST-CUS02-003-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS02-003-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| SessionSettingsProvider | ST-CUS02-001-BE-04 | ST-CUS02-003-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS02-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-003-BE-04 | supporting unit test | IdleSessionPolicy: limitFor, assertActive |
| 2 | ST-CUS02-003-BE-05 | supporting unit test | SessionRepository: listIdleBefore |
| 3 | ST-CUS02-003-BE-02 | TC-CUS02-003-J01, TC-CUS02-003-S01, TC-CUS02-003-S03, TC-CUS02-003-J02 | CustomerIdleGuard: canActivate |
| 4 | ST-CUS02-003-BE-03 | supporting unit test | CustomerTokenRefresher: refresh |
| 5 | ST-CUS02-003-BE-06 | TC-CUS02-003-S02 | CustomerIdleSweep: run |
| 6 | ST-CUS02-003-BE-01 | TC-CUS02-003-P01, TC-CUS02-003-P02, TC-CUS02-003-C04 | TokenRefreshController: refresh |

## 5. The sub-tasks

### ST-CUS02-003-BE-01 TokenRefreshController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/token-refresh.controller.spec.ts`. |
| Classes and methods | TokenRefreshController: refresh |
| What to do | `refresh`:<br>1. Route: POST /api/customer/v1/auth/token/refresh (contract API-AUTH-04).<br>2. Refusals the contract names: 401 UNAUTHORIZED; 403 FORBIDDEN; 409 CONFLICT; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS02-003-C04, TC-CUS02-003-P01, TC-CUS02-003-P02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-003-C04, TC-CUS02-003-P01, TC-CUS02-003-P02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-003-BE-02 CustomerIdleGuard

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/guards/customer-idle.guard.ts` (new). Test file: `backend/apps/customer-api/src/guards/customer-idle.guard.spec.ts`. |
| Classes and methods | CustomerIdleGuard: canActivate |
| What to do | **Call FailClosedRunner.run** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>**Call SessionService.validate** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02) for control A07; do not rebuild it.<br>`canActivate`:<br>1. Runs inside FailClosedRunner.run: if the session service or the settings cannot answer, the request is refused, never allowed.<br>2. IdleSessionPolicy.assertActive(session): the last activity is compared with the limit on every request, so the limit does not depend on the browser timer.<br>3. Past the limit: CustomerSessionService.end(reason idle) and SessionExpiredException (401).<br>4. Otherwise SessionService.touch records the request as use. |
| Depends on | FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); CustomerSessionService.end (owner epic or framework; use the stand-in port until it exists); SessionService.touch (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10) |
| Test first | Cases TC-CUS02-003-J01, TC-CUS02-003-J02, TC-CUS02-003-S01, TC-CUS02-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/guards/customer-idle.guard.ts` |
| OWASP | A04, A07 · AC-SEC-CUS-21-01; AC-SEC-CUS-21-04 · If the session service fails during the idle check the request is refused, never allowed; A session idle past the limit is refused on any request even if the kiosk timer did not run |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-003-J01, TC-CUS02-003-J02, TC-CUS02-003-S01, TC-CUS02-003-S03). The security test TC-CUS02-003-S01 of AC-SEC-CUS-21-01 passes, and `@owasp A07 AC-SEC-CUS-21-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-003-S03 of AC-SEC-CUS-21-04 passes, and `@owasp A04 AC-SEC-CUS-21-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-003-BE-03 CustomerTokenRefresher

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/customer-token-refresher.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-token-refresher.service.spec.ts`. |
| Classes and methods | CustomerTokenRefresher: refresh |
| What to do | `refresh`:<br>1. IdempotencyInterceptor.<br>2. IdleSessionPolicy.assertActive.<br>3. RefreshRotation.rotate with the refresh cookie: a value used twice ends the whole session (RefreshReuseException).<br>4. SessionCookieWriter.write the new pair; 204; NoStoreInterceptor.<br>5. The shared request layer of the front end calls it; no screen does. |
| Depends on | IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); RefreshRotation.rotate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-03); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RefreshReuseException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-11) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS02-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-token-refresher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-003-BE-04 IdleSessionPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/policies/idle-session.policy.ts` (new). Test file: `backend/libs/identity/src/policies/idle-session.policy.spec.ts`. |
| Classes and methods | IdleSessionPolicy: limitFor, assertActive |
| What to do | `limitFor`:<br>1. SessionSettingsProvider.forTenant for tenant and device kind.<br>2. Add idle and notice seconds.<br>3. Cap by the longest session in SecurityConfig.session.<br>4. A refresh after the limit is refused.<br>`assertActive`:<br>1. Take the session and its last-activity time; limit = limitFor(tenant, device kind).<br>2. If now minus last activity is more than the limit, throw SessionExpiredException (401); otherwise return without a change.<br>3. The check runs on every request, so the limit does not depend on the browser timer. |
| Depends on | SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); SecurityConfig.session (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS02-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/policies/idle-session.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-003-BE-05 SessionRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/repositories/session/contract.ts` (extend) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/session/contract.spec.ts`. |
| Classes and methods | SessionRepository: listIdleBefore |
| What to do | `listIdleBefore`:<br>1. Query table session through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5. |
| Depends on | none (can start at once) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS02-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/repositories/session/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-003-BE-06 CustomerIdleSweep

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts` (new). Test file: `backend/apps/scheduler-job/src/services/customer-idle-sweep.service.spec.ts`. |
| Classes and methods | CustomerIdleSweep: run |
| What to do | **Call SessionEnd.end** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>`run`: Every 15 minutes: 1 for each tenant IdleSessionPolicy.limitFor. 2 SessionRepository.listIdleBefore(cutoff). 3 For each, inside one transaction re-read the last activity (a later request wins over the sweep) and end it with SessionEnd.end (reason idle): revoked, removed from the active list, audit entry written. 4 One failure never stops the others. |
| Depends on | IdleSessionPolicy.limitFor (ST-CUS02-003-BE-04); SessionRepository.listIdleBefore (ST-CUS02-003-BE-05); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) |
| Test first | Cases TC-CUS02-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts` |
| OWASP | A07 · AC-SEC-CUS-21-02 · An idle time-out revokes the session, removes it from the active list and writes an audit entry |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS02-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-003-S02). The security test TC-CUS02-003-S02 of AC-SEC-CUS-21-02 passes, and `@owasp A07 AC-SEC-CUS-21-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-003-BE-01 | AC-US-CUS02-003-01, {blue}AC-US-CUS02-003-05 | TC-CUS02-003-P01, TC-CUS02-003-P02, TC-CUS02-003-C04 | `backend/apps/customer-api/src/controllers/identity/token-refresh.controller.ts` | section 6, slice 3 |
| ST-CUS02-003-BE-02 | AC-US-CUS02-003-01, AC-US-CUS02-003-02, AC-US-CUS02-003-04, {blue}AC-US-CUS02-003-05 | TC-CUS02-003-J01, TC-CUS02-003-S01, TC-CUS02-003-S03, TC-CUS02-003-J02 | `backend/apps/customer-api/src/guards/customer-idle.guard.ts` | section 6, slice 3 |
| ST-CUS02-003-BE-03 | - | - | `backend/libs/identity/src/services/customer-token-refresher.service.ts` | section 6, slice 3 |
| ST-CUS02-003-BE-04 | - | - | `backend/libs/identity/src/policies/idle-session.policy.ts` | section 6, slice 3 |
| ST-CUS02-003-BE-05 | - | - | `backend/libs/identity/src/repositories/session/contract.ts` | section 6, slice 3 |
| ST-CUS02-003-BE-06 | AC-US-CUS02-003-03 | TC-CUS02-003-S02 | `backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts` | section 6, slice 3 |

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
| P-2 | SessionRepository.listIdleBefore is not a method of the platform register | {blue}Ask the owner to add it; the sweep needs it. Until then the sweep reads through listActive{/blue} | open |
| TBD-CUS02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
