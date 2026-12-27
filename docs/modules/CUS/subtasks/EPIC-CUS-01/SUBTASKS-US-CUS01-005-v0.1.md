# Sub-tasks · US-CUS01-005 Platform checks the code and starts the customer session

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-005 Platform checks the code and starts the customer session |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 11 |
| Acceptance criteria | 18 (9 security) |
| Contracts | API-AUTH-03, API-AUTH-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-005-01 | AC-CUS-04-03 | Given a correct code within its life, when API-AUTH-03 is called, then the session starts and the customer data is returned. | TC-CUS01-005-J01 | TC-CUS01-005-P01 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-02 | AC-CUS-04-04 | Given a first successful verify for this number, when the session starts, then the platform generates the Customer ID and keeps it; the customer is not asked for any ID. | TC-CUS01-005-J02 | TC-CUS01-005-P02 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-03 | AC-CUS-04-05 | Given a returning customer, when they verify a new code for the same mobile number on another device or on the kiosk, then they get the same Customer ID and progress. | TC-CUS01-005-J03 | TC-CUS01-005-P03 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-04 | AC-CUS-04-06 | Given a wrong code, when it is verified, then the answer is CODE_WRONG with the tries left and the count goes down. | TC-CUS01-005-J04 | TC-CUS01-005-P04 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-05 | AC-CUS-04-07 | Given the code was used once, when the same code is sent again, then it is refused as a wrong code. | TC-CUS01-005-J05 | TC-CUS01-005-P05 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| {blue}AC-US-CUS01-005-06{/blue} | AC-CUS-04-10 | {blue}Given a code older than 5 minutes, when it is verified, then the answer is CODE_EXPIRED and the code is refused.{/blue} | TC-CUS01-005-J06 | TC-CUS01-005-P06 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| {blue}AC-US-CUS01-005-07{/blue} | AC-CUS-04-11 | {blue}Given 5 wrong tries for one code, when another is tried, then the answer is CODE_LOCKED with `lockedUntil` and nothing is checked.{/blue} | TC-CUS01-005-J07 | TC-CUS01-005-P07 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| {blue}AC-US-CUS01-005-08{/blue} | AC-CUS-04-13 | {blue}Given the customer is signed in on the kiosk or the phone, when the session is used, then it follows the idle and longest-session rule set by the tenant (90 seconds with a 20-second notice; 8 hours).{/blue} | TC-CUS01-005-J08 | TC-CUS01-005-P08 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-09 | AC-CUS-01-X-02 | Given the pilot start, when customers sign in, then no daily Customer ID file from the tenant is needed. | TC-CUS01-005-J09 | TC-CUS01-005-P09 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-10 | AC-SEC-CUS-04-03 | Given a code that is wrong, expired, used or locked, when the customer is told, then the text does not reveal the correct code or the account state beyond the screen's own states. | TC-CUS01-005-S01 (security) | - | ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-11 | AC-SEC-CUS-04-04 | Given a successful verify, when the cookies are set, then the access and refresh values are http-only, secure and not sent on cross-site requests, and a new session value is issued; an old session value no longer works. | TC-CUS01-005-S02 (security) | - | ST-CUS01-005-BE-05 |
| AC-US-CUS01-005-12 | AC-SEC-CUS-04-05 | Given two verify calls with the same code arrive at the same moment, when both are handled, then only one succeeds and one session is issued. | TC-CUS01-005-S03 (security) | - | ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-13 | AC-SEC-CUS-04-06 | Given the customer session ends (idle, longest time, exit), when it ends, then it is revoked, removed from the list of active sessions and an audit entry is written. | TC-CUS01-005-S04 (security) | - | ST-CUS01-005-BE-05 |
| AC-US-CUS01-005-14 | AC-SEC-CUS-04-07 | Given the verify response, when it is returned, then it tells browsers and proxies not to store it. | TC-CUS01-005-S05 (security) | - | ST-CUS01-005-BE-01 |
| AC-US-CUS01-005-15 | AC-SEC-CUS-04-08 | Given a code that is not six digits, when it is sent, then the server refuses it naming the field and nothing is checked. | TC-CUS01-005-S06 (security) | - | ST-CUS01-005-BE-02 |
| AC-US-CUS01-005-16 | AC-SEC-CUS-04-09 | Given any sign-in success, failure or lock-out, when it happens, then an audit entry with who (masked number), what, when and result is written; repeated failures past the threshold raise an alert. | TC-CUS01-005-S07 (security) | - | ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-17 | AC-SEC-CUS-04-10 | Given the permission or token check fails inside the server, when a request is handled, then it is refused, never allowed. | TC-CUS01-005-S08 (security) | - | ST-CUS01-005-BE-04 |
| AC-US-CUS01-005-18 | AC-SEC-CUS-04-11 | Given a staff access token, when it is sent to a customer route, then it is refused because the customer and staff tokens have different audiences. | TC-CUS01-005-S09 (security) | - | ST-CUS01-005-BE-05 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-03 | TC-CUS01-005-C03 | ST-CUS01-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessTokenService | ST-PLT01-010-BE-01 | ST-CUS01-005-BE-05 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS01-005-BE-04 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS01-005-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS01-005-BE-01 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS01-005-BE-05 |
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-CUS01-005-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS01-005-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-005-BE-03 |
| SecurityConfig | ST-PLT01-014-BE-01 | ST-CUS01-005-BE-05 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS01-005-BE-04 |
| SessionCookieWriter | ST-PLT01-010-BE-07 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-05 |
| SessionEnd | ST-PLT01-010-BE-06 | ST-CUS01-005-BE-05 |
| SessionService | ST-PLT01-010-BE-02 | ST-CUS01-005-BE-05 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-005-BE-01, ST-CUS01-005-BE-02 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS01-005-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RegistrationHandle | ST-CUS01-003-BE-05 | ST-CUS01-005-BE-04 |
| Customer | ST-CUS01-003-BE-10 | ST-CUS01-005-BE-04, ST-CUS01-005-BE-06, ST-CUS01-005-BE-07, ST-CUS01-005-BE-11 |
| CustomerRepository | ST-CUS01-003-BE-12 | ST-CUS01-005-BE-06 |
| OneTimeCodeHasher | ST-CUS01-004-BE-05 | ST-CUS01-005-BE-04 |
| CodeAttemptsPolicy | ST-CUS01-004-BE-06 | ST-CUS01-005-BE-04 |
| OneTimeCodeRepository | ST-CUS01-004-BE-09 | ST-CUS01-005-BE-04 |
| InMemoryTextMessage | ST-CUS01-011-BE-03 | ST-CUS01-005-BE-11 |

## 4. Work order (test first)

Start with card ST-CUS01-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-005-BE-08 | supporting unit test | CodeWrongException: (CODE_WRONG with tries left) |
| 2 | ST-CUS01-005-BE-09 | supporting unit test | CodeExpiredException: (CODE_EXPIRED) |
| 3 | ST-CUS01-005-BE-10 | supporting unit test | CodeLockedException: (CODE_LOCKED with lockedUntil) |
| 4 | ST-CUS01-005-BE-04 | TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08 | CodeVerificationService: verify |
| 5 | ST-CUS01-005-BE-05 | TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09 | CustomerSessionService: start, end |
| 6 | ST-CUS01-005-BE-06 | supporting unit test | CustomerProvisioner: findOrCreate |
| 7 | ST-CUS01-005-BE-07 | supporting unit test | CustomerIdGenerator: next |
| 8 | ST-CUS01-005-BE-02 | TC-CUS01-005-S06 | CodeVerifyDto: fields |
| 9 | ST-CUS01-005-BE-03 | supporting unit test | CustomerSessionTransformer: toResponse |
| 10 | ST-CUS01-005-BE-01 | TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05, TC-CUS01-005-C03 | SignInController: verify |
| 11 | ST-CUS01-005-BE-11 | supporting unit test | CustomerSignInJourney: walkThrough |

## 5. The sub-tasks

### ST-CUS01-005-BE-01 SignInController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/sign-in.controller.spec.ts`. |
| Classes and methods | SignInController: verify |
| What to do | **Call NoStoreInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>`verify`:<br>1. Public route; tenant from the registration handle.<br>2. IdempotencyInterceptor.<br>3. CodeVerifyDto: exactly six digits or refused naming the field, nothing checked.<br>4. CodeVerificationService.verify inside FailClosedRunner.run (any error means refuse).<br>5. SessionCookieWriter sets the cookies; NoStoreInterceptor marks the answer not cacheable.<br>6. CustomerSessionTransformer returns customerId, name, language, idleSeconds, noticeSeconds, returning.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); CodeVerifyDto (ST-CUS01-005-BE-02); CodeVerificationService.verify (ST-CUS01-005-BE-04); CustomerSessionTransformer (ST-CUS01-005-BE-03) |
| Test first | Cases TC-CUS01-005-C03, TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts` |
| OWASP | A02 · AC-SEC-CUS-04-07 · The verify response tells browsers and proxies not to store it |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-005-C03, TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05). The security test TC-CUS01-005-S05 of AC-SEC-CUS-04-07 passes, and `@owasp A02 AC-SEC-CUS-04-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-02 CodeVerifyDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/code-verify.dto.spec.ts`. |
| Classes and methods | CodeVerifyDto: fields |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>1. The fields of API-AUTH-03 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field registrationId : string : required yes : From API-AUTH-01<br>4. field code : string, exactly 6 digits : required yes : Single use<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS01-005-S06. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-04-08 · A code that is not six digits is refused naming the field and nothing is checked |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-005-S06). The security test TC-CUS01-005-S06 of AC-SEC-CUS-04-08 passes, and `@owasp A03 AC-SEC-CUS-04-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-03 CustomerSessionTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/customer-session.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/customer-session.transformer.spec.ts`. |
| Classes and methods | CustomerSessionTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, returning}}; access and refresh values are set as secure, http-only, same-site cookies; the answer is not cacheable<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/customer-session.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-04 CodeVerificationService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/code-verification.service.ts` (new). Test file: `backend/libs/identity/src/services/code-verification.service.spec.ts`. |
| Classes and methods | CodeVerificationService: verify |
| What to do | **Call TransactionHelper.run** (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01) for control A04; do not rebuild it.<br>**Call FailClosedRunner.run** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>**Call NeutralAnswerPolicy.respond** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11) for control A07; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`verify`:<br>1. RegistrationHandle.open, OneTimeCodeRepository.latestFor.<br>2. Refuse by state: used (as a wrong code), expired, locked (CodeLockedException with lockedUntil); the text names no correct code and no account state beyond the screen's states.<br>3. OneTimeCodeHasher.matches; on a miss CodeAttemptsPolicy.recordWrong (lock at the limit) and CodeWrongException with the tries left.<br>4. On a match mark used with a conditional write (OneTimeCodeRepository.markUsedIfOpen): of two calls at the same moment only one wins.<br>5. In one TransactionHelper.run: CustomerProvisioner.findOrCreate (Customer ID for a first time), link the consent record, then CustomerSessionService.start.<br>6. AuditWriter.record every success, failure and lock-out with the masked number; failures past the threshold raise SecurityEventEmitter.emit. |
| Depends on | RegistrationHandle.open (ST-CUS01-003-BE-05); OneTimeCodeRepository.latestFor (ST-CUS01-004-BE-09); OneTimeCodeHasher.matches (ST-CUS01-004-BE-05); CodeAttemptsPolicy.recordWrong (ST-CUS01-004-BE-06); CustomerProvisioner.findOrCreate (ST-CUS01-005-BE-06); CustomerSessionService.start (ST-CUS01-005-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); CodeLockedException (ST-CUS01-005-BE-10); CodeWrongException (ST-CUS01-005-BE-08); Customer (ST-CUS01-003-BE-10) |
| Test first | Cases TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/code-verification.service.ts` |
| OWASP | A04, A07, A09 · AC-SEC-CUS-04-03; AC-SEC-CUS-04-05; AC-SEC-CUS-04-09; AC-SEC-CUS-04-10 · Two verify calls with the same code at the same moment: only one succeeds and one session is issued; If the permission or token check fails inside the server the request is refused, never allowed; A wrong, expired, used or locked code message reveals neither the correct code nor the account state; Every sign-in success, failure and lock-out is audited with the masked number; repeated failures raise an alert |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS01-005. |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08). The security test TC-CUS01-005-S01 of AC-SEC-CUS-04-03 passes, and `@owasp A07 AC-SEC-CUS-04-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S03 of AC-SEC-CUS-04-05 passes, and `@owasp A04 AC-SEC-CUS-04-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S07 of AC-SEC-CUS-04-09 passes, and `@owasp A09 AC-SEC-CUS-04-09` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S08 of AC-SEC-CUS-04-10 passes, and `@owasp A04 AC-SEC-CUS-04-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-05 CustomerSessionService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/customer-session.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-session.service.spec.ts`. |
| Classes and methods | CustomerSessionService: start, end |
| What to do | **Call AccessTokenService.issue** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01) for control A01; do not rebuild it.<br>**Call SessionCookieWriter.write** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07) for control A07; do not rebuild it.<br>**Call SessionEnd.end** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06) for control A07; do not rebuild it.<br>`start`:<br>1. SessionService.issue with owner = customer, audience customer-api (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device kind from the registration.<br>2. A new session value every time (the old one no longer works).<br>3. SessionCookieWriter.write: http-only, secure, same-site flags from SecurityConfig.<br>4. Return the idle and notice seconds from SessionSettingsProvider (EPIC-CUS-02).<br>`end`:<br>1. SessionEnd.end(target, reason) revokes the session, removes it from the active list and writes the audit entry in one transaction (reasons: exit, idle, longest time, administrator).<br>2. SessionCookieWriter.clear on the answer.<br>3. The log line holds no name or number (LogMasker). |
| Depends on | SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); SecurityConfig.cookie (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02) |
| Test first | Cases TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-session.service.ts` |
| OWASP | A01, A07 · AC-SEC-CUS-04-04; AC-SEC-CUS-04-06; AC-SEC-CUS-04-11 · A staff access token sent to a customer route is refused because the audiences differ; Cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works; An ended session (idle, longest time, exit) is revoked, removed from the active list and audited |
| Late call | A call still on its way when the session ends is ignored: its answer must not set a session or show data; test: end the session, then let the late answer arrive. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form). |
| Done when | Every test of this card passes (TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09). The security test TC-CUS01-005-S02 of AC-SEC-CUS-04-04 passes, and `@owasp A07 AC-SEC-CUS-04-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S04 of AC-SEC-CUS-04-06 passes, and `@owasp A07 AC-SEC-CUS-04-06` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-005-S09 of AC-SEC-CUS-04-11 passes, and `@owasp A01 AC-SEC-CUS-04-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-06 CustomerProvisioner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/customer-provisioner.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-provisioner.service.spec.ts`. |
| Classes and methods | CustomerProvisioner: findOrCreate |
| What to do | `findOrCreate`:<br>1. CustomerRepository.findByMobileHash inside the tenant; when found return the same customer (same Customer ID on kiosk and phone).<br>2. When not found: CustomerIdGenerator.next, then CustomerRepository.insert with name and number from the registration (already encrypted), dealer and language.<br>3. Link the registration's consent records to the customer. Runs inside the caller's transaction. |
| Depends on | CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); Customer (ST-CUS01-003-BE-10); CustomerIdGenerator.next (ST-CUS01-005-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-provisioner.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-07 CustomerIdGenerator

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/services/customer-id-generator.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-id-generator.service.spec.ts`. |
| Classes and methods | CustomerIdGenerator: next |
| What to do | `next`:<br>1. Return a new unique Customer ID inside the tenant; it holds nothing taken from the name or the number.<br>2. Two calls at the same moment never return the same value (use the database sequence or a unique key with retry). |
| Depends on | Customer (ST-CUS01-003-BE-10) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-id-generator.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-08 CodeWrongException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/code-wrong.exception.ts` (new). Test file: `backend/libs/identity/src/errors/code-wrong.exception.spec.ts`. |
| Classes and methods | CodeWrongException: (CODE_WRONG with tries left) |
| What to do | 1. LLD says: (CODE_WRONG with tries left)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-wrong.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-09 CodeExpiredException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/code-expired.exception.ts` (new). Test file: `backend/libs/identity/src/errors/code-expired.exception.spec.ts`. |
| Classes and methods | CodeExpiredException: (CODE_EXPIRED) |
| What to do | 1. LLD says: (CODE_EXPIRED)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-expired.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-10 CodeLockedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/code-locked.exception.ts` (new). Test file: `backend/libs/identity/src/errors/code-locked.exception.spec.ts`. |
| Classes and methods | CodeLockedException: (CODE_LOCKED with lockedUntil) |
| What to do | 1. LLD says: (CODE_LOCKED with lockedUntil)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-locked.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-005-BE-11 CustomerSignInJourney

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/e2e/customer-sign-in.e2e.ts` (new). Test file: `backend/tests/e2e/customer-sign-in.e2e.spec.ts`. |
| Classes and methods | CustomerSignInJourney: walkThrough |
| What to do | `walkThrough`:<br>1. Entry with a dealer token, consent notice, register, request code (InMemoryTextMessage keeps the text), verify, session cookies set.<br>2. Second device with the same number: same Customer ID and progress.<br>3. Already-registered path, expired code, wrong code, locked after the limit; no case shows the correct code or the account state. |
| Depends on | InMemoryTextMessage (ST-CUS01-011-BE-03); Customer (ST-CUS01-003-BE-10) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS01-005. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/e2e/customer-sign-in.e2e.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-005-BE-01 | AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, {blue}AC-US-CUS01-005-06, {blue}AC-US-CUS01-005-07, {blue}AC-US-CUS01-005-08, AC-US-CUS01-005-09, AC-US-CUS01-005-14 | TC-CUS01-005-P01, TC-CUS01-005-P02, TC-CUS01-005-P03, TC-CUS01-005-P04, TC-CUS01-005-P05, TC-CUS01-005-P06, TC-CUS01-005-P07, TC-CUS01-005-P08, TC-CUS01-005-P09, TC-CUS01-005-S05, TC-CUS01-005-C03 | `backend/apps/customer-api/src/controllers/identity/sign-in.controller.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-02 | AC-US-CUS01-005-15 | TC-CUS01-005-S06 | `backend/apps/customer-api/src/dtos/identity/code-verify.dto.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-03 | - | - | `backend/apps/customer-api/src/transformer/customer-session.transformer.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-04 | AC-US-CUS01-005-01, AC-US-CUS01-005-02, AC-US-CUS01-005-03, AC-US-CUS01-005-04, AC-US-CUS01-005-05, {blue}AC-US-CUS01-005-06, {blue}AC-US-CUS01-005-07, {blue}AC-US-CUS01-005-08, AC-US-CUS01-005-09, AC-US-CUS01-005-10, AC-US-CUS01-005-12, AC-US-CUS01-005-16, AC-US-CUS01-005-17 | TC-CUS01-005-J01, TC-CUS01-005-J02, TC-CUS01-005-J03, TC-CUS01-005-J04, TC-CUS01-005-J05, TC-CUS01-005-J06, TC-CUS01-005-J07, TC-CUS01-005-J08, TC-CUS01-005-J09, TC-CUS01-005-S01, TC-CUS01-005-S03, TC-CUS01-005-S07, TC-CUS01-005-S08 | `backend/libs/identity/src/services/code-verification.service.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-05 | AC-US-CUS01-005-11, AC-US-CUS01-005-13, AC-US-CUS01-005-18 | TC-CUS01-005-S02, TC-CUS01-005-S04, TC-CUS01-005-S09 | `backend/libs/identity/src/services/customer-session.service.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-06 | - | - | `backend/libs/identity/src/services/customer-provisioner.service.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-07 | - | - | `backend/libs/identity/src/services/customer-id-generator.service.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-08 | - | - | `backend/libs/identity/src/errors/code-wrong.exception.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-09 | - | - | `backend/libs/identity/src/errors/code-expired.exception.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-10 | - | - | `backend/libs/identity/src/errors/code-locked.exception.ts` | section 6, slice 5 |
| ST-CUS01-005-BE-11 | - | - | `backend/tests/e2e/customer-sign-in.e2e.ts` | section 6, slice 5 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
