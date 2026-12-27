# Sub-tasks · US-CUS02-001 Platform tells the screen who is signed in and the idle times

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-001 Platform tells the screen who is signed in and the idle times |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 6 (3 security) |
| Contracts | API-AUTH-06 |
| Items decided later (TBD) | TBD-CUS02-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-001-01 | AC-CUS-21-07 | Given the tenant has set an idle time and a notice time, when the session is read (API-AUTH-06), then the kiosk uses those values; given the tenant has set none, then it uses 90 seconds and 20 seconds. | TC-CUS02-001-J01 | TC-CUS02-001-P01 | ST-CUS02-001-BE-01, ST-CUS02-001-BE-03 |
| AC-US-CUS02-001-02 | AC-CUS-21-08 | Given a customer on a phone, when the tenant has set no different time, then the same idle time and notice time as on the kiosk apply; given the tenant has set a different time for phones, then that time applies on phones only. | TC-CUS02-001-J02 | TC-CUS02-001-P02 | ST-CUS02-001-BE-01, ST-CUS02-001-BE-03 |
| AC-US-CUS02-001-03 | AC-CUS-02-X-04 | Given the tenant changes the idle time or notice time, when a customer's next session is read (API-AUTH-06), then the new values are returned. | TC-CUS02-001-J03 | TC-CUS02-001-P03 | ST-CUS02-001-BE-01, ST-CUS02-001-BE-03 |
| AC-US-CUS02-001-04 | AC-SEC-CUS-21-03 | Given the idle time and notice time, when code needs them, then they are read from typed central configuration per tenant and not from a number written in the code or sent by the browser. | TC-CUS02-001-S01 (security) | - | ST-CUS02-001-BE-05 |
| AC-US-CUS02-001-05 | AC-SEC-CUS-02-X-01 | Given the session is read without a valid session, when the request is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-001-S02 (security) | - | ST-CUS02-001-BE-01 |
| AC-US-CUS02-001-06 | AC-SEC-CUS-20-04 | Given the session answer, when it is returned, then it carries the name but no mobile number, and it is marked as not to be stored by browsers or proxies. | TC-CUS02-001-S03 (security) | - | ST-CUS02-001-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-06 | TC-CUS02-001-C06 | ST-CUS02-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS02-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS02-001-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS02-001-BE-01 |
| Session | ST-PLT01-010-BE-05 | ST-CUS02-001-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS02-001-BE-01 |
| SessionService | ST-PLT01-010-BE-02 | ST-CUS02-001-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS02-001-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerIdleGuard | ST-CUS02-003-BE-02 | ST-CUS02-001-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS02-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-001-BE-05 | TC-CUS02-001-S01 | CustomerSessionConfig: values |
| 2 | ST-CUS02-001-BE-06 | supporting unit test | SessionNotFoundException: (404 standard error) |
| 3 | ST-CUS02-001-BE-03 | TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03 | CustomerSessionReader: read |
| 4 | ST-CUS02-001-BE-04 | supporting unit test | SessionSettingsProvider: forTenant |
| 5 | ST-CUS02-001-BE-02 | TC-CUS02-001-S03 | SessionReadTransformer: toResponse |
| 6 | ST-CUS02-001-BE-01 | TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02, TC-CUS02-001-C06 | SessionController: read |

## 5. The sub-tasks

### ST-CUS02-001-BE-01 SessionController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/identity/session.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/session.controller.spec.ts`. |
| Classes and methods | SessionController: read |
| What to do | **Call SessionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>`read`:<br>1. Signed-in route: SessionGuard and RouteGuard (global) refuse a call without a valid session with the standard error and a security-log entry.<br>2. CustomerIdleGuard (slice 3).<br>3. CustomerSessionReader.read.<br>4. SessionReadTransformer; NoStoreInterceptor marks the answer not cacheable.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); CustomerSessionReader.read (ST-CUS02-001-BE-03); CustomerIdleGuard (ST-CUS02-003-BE-02); SessionReadTransformer (ST-CUS02-001-BE-02) |
| Test first | Cases TC-CUS02-001-C06, TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-02-X-01 · A session read without a valid session is refused with the standard error and a security-log entry |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-001-C06, TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02). The security test TC-CUS02-001-S02 of AC-SEC-CUS-02-X-01 passes, and `@owasp A01 AC-SEC-CUS-02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-001-BE-02 SessionReadTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/session-read.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/session-read.transformer.spec.ts`. |
| Classes and methods | SessionReadTransformer: toResponse |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>**Call NoStoreInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>`toResponse`:<br>1. Return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind}} (suggested shape; the mobile number is never in it); answer is marked not cacheable<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS02-001-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/session-read.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-20-04 · The session answer carries the name but no mobile number and is not to be stored by browsers or proxies |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-001-S03). The security test TC-CUS02-001-S03 of AC-SEC-CUS-20-04 passes, and `@owasp A02 AC-SEC-CUS-20-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-001-BE-03 CustomerSessionReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/customer-session-reader.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-session-reader.service.spec.ts`. |
| Classes and methods | CustomerSessionReader: read |
| What to do | `read`:<br>1. Session and tenant from the verified token only (TenantContext.requireTenant); nothing from the request.<br>2. SessionService.validate; a session ended on another device gives SessionNotFoundException (404).<br>3. SessionSettingsProvider.forTenant(tenant, deviceKind).<br>4. CustomerRepository.findById for name and language.<br>5. Return customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind; no mobile number. |
| Depends on | SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); SessionSettingsProvider.forTenant (ST-CUS02-001-BE-04); CustomerRepository.findById (owner epic or framework; use the stand-in port until it exists); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionNotFoundException (ST-CUS02-001-BE-06) |
| Test first | Cases TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/customer-session-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-001-BE-04 SessionSettingsProvider

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/session-settings-provider.service.ts` (new). Test file: `backend/libs/identity/src/services/session-settings-provider.service.spec.ts`. |
| Classes and methods | SessionSettingsProvider: forTenant |
| What to do | `forTenant`:<br>1. TenantSettingsPort.sessionTimes(tenantId, deviceKind) read on each call (a change shows at the next read).<br>2. A phone with no phone time gets the kiosk values.<br>3. Missing values fall back to CustomerSessionConfig.values.<br>4. Never a number written in the code and never a value sent by the browser. |
| Depends on | TenantSettingsPort.sessionTimes (owner epic or framework; use the stand-in port until it exists); CustomerSessionConfig.values (ST-CUS02-001-BE-05) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS02-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/services/session-settings-provider.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-001-BE-05 CustomerSessionConfig

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/customer-session.ts` (new). Test file: `backend/config/customer-session.spec.ts`. |
| Classes and methods | CustomerSessionConfig: values |
| What to do | **New control A05, built here:** Idle and notice times come from typed central configuration per tenant, not a number in the code or a value sent by the browser.<br>Per the LLD slice 1: values |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS02-001-S01. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/config/customer-session.ts` |
| OWASP | A05 · AC-SEC-CUS-21-03 · Idle and notice times come from typed central configuration per tenant, not a number in the code or a value sent by the browser |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-001-S01). The security test TC-CUS02-001-S01 of AC-SEC-CUS-21-03 passes, and `@owasp A05 AC-SEC-CUS-21-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-001-BE-06 SessionNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/session-not-found.exception.ts` (new). Test file: `backend/libs/identity/src/errors/session-not-found.exception.spec.ts`. |
| Classes and methods | SessionNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS02-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/identity/src/errors/session-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-001-BE-01 | AC-US-CUS02-001-01, AC-US-CUS02-001-02, AC-US-CUS02-001-03, AC-US-CUS02-001-05 | TC-CUS02-001-P01, TC-CUS02-001-P02, TC-CUS02-001-P03, TC-CUS02-001-S02, TC-CUS02-001-C06 | `backend/apps/customer-api/src/controllers/identity/session.controller.ts` | section 6, slice 1 |
| ST-CUS02-001-BE-02 | AC-US-CUS02-001-06 | TC-CUS02-001-S03 | `backend/apps/customer-api/src/transformer/session-read.transformer.ts` | section 6, slice 1 |
| ST-CUS02-001-BE-03 | AC-US-CUS02-001-01, AC-US-CUS02-001-02, AC-US-CUS02-001-03 | TC-CUS02-001-J01, TC-CUS02-001-J02, TC-CUS02-001-J03 | `backend/libs/identity/src/services/customer-session-reader.service.ts` | section 6, slice 1 |
| ST-CUS02-001-BE-04 | - | - | `backend/libs/identity/src/services/session-settings-provider.service.ts` | section 6, slice 1 |
| ST-CUS02-001-BE-05 | AC-US-CUS02-001-04 | TC-CUS02-001-S01 | `backend/config/customer-session.ts` | section 6, slice 1 |
| ST-CUS02-001-BE-06 | - | - | `backend/libs/identity/src/errors/session-not-found.exception.ts` | section 6, slice 1 |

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
| TBD-CUS02-01 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
