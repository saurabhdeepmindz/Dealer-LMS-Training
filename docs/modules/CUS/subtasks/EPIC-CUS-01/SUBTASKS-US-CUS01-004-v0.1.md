# Sub-tasks · US-CUS01-004 Platform sends a one-time code to a registered number

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-004 Platform sends a one-time code to a registered number |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 9 (5 security) |
| Contracts | API-AUTH-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-004-01 | AC-CUS-02-09 | Given the mobile number is already registered, when a code is requested for sign-in, then a code is sent and the sign-in path continues. | TC-CUS01-004-J01 | TC-CUS01-004-P01 | ST-CUS01-004-BE-01, ST-CUS01-004-BE-04 |
| AC-US-CUS01-004-02 | AC-CUS-02-10 | Given the hand-off to the text message provider fails, when API-AUTH-02 answers, then it returns a clear error and keeps the registration so the customer can try again. | TC-CUS01-004-J02 | TC-CUS01-004-P02 | ST-CUS01-004-BE-01, ST-CUS01-004-BE-04 |
| {blue}AC-US-CUS01-004-03{/blue} | AC-CUS-04-08 | {blue}Given a code was sent less than 30 seconds ago, when another is requested, then it is refused with the wait left; after that time a new code is sent and the old one stops working.{/blue} | TC-CUS01-004-J03 | TC-CUS01-004-P03 | ST-CUS01-004-BE-01, ST-CUS01-004-BE-04 |
| {blue}AC-US-CUS01-004-04{/blue} | AC-CUS-04-09 | {blue}Given 5 code requests in an hour for one number, when a sixth is made, then it is refused with a wait message.{/blue} | TC-CUS01-004-J04 | TC-CUS01-004-P04 | ST-CUS01-004-BE-01, ST-CUS01-004-BE-04 |
| AC-US-CUS01-004-05 | AC-SEC-CUS-02-02 | Given a number of any state, when a code is requested, then the answer to a third party does not reveal more than the screen's own states and repeated requests are limited. | TC-CUS01-004-S01 (security) | - | ST-CUS01-004-BE-04 |
| AC-US-CUS01-004-06 | AC-SEC-CUS-04-01 | Given a one-time code, when it is stored, then only a keyed hash is in the data store; it is made from the secure random source and is never in a response, a log line or an error body. | TC-CUS01-004-S02 (security) | - | ST-CUS01-004-BE-05 |
| AC-US-CUS01-004-07 | AC-SEC-CUS-04-02 | Given repeated code requests over the limit, when another arrives, then it is limited with the standard error and the answer does not say whether the number has an account. | TC-CUS01-004-S03 (security) | - | ST-CUS01-004-BE-06 |
| AC-US-CUS01-004-08 | AC-SEC-CUS-01-X-02 | Given the code numbers (life, tries, wait, requests per hour), when code needs them, then they are read from typed central configuration and not written in the code. | TC-CUS01-004-S04 (security) | - | ST-CUS01-004-BE-11 |
| AC-US-CUS01-004-09 | AC-SEC-CUS-01-X-03 | Given the sign-in flow, when the design is reviewed, then a short threat note exists with abuse cases (code guessing, number harvesting, text message pumping) and the controls that answer them. | TC-CUS01-004-S05 (security) | - | ST-CUS01-004-IN-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-02 | TC-CUS01-004-C02 | ST-CUS01-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS01-004-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS01-004-BE-09 |
| CachePort | ST-PLT01-007-BE-05 | ST-CUS01-004-BE-04 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CUS01-004-BE-05 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS01-004-BE-01 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS01-004-BE-05 |
| NeutralAnswerPolicy | ST-PLT01-009-BE-11 | ST-CUS01-004-BE-04 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-CUS01-004-BE-04 |
| RateLimiter | ST-PLT01-007-BE-01 | ST-CUS01-004-BE-04, ST-CUS01-004-BE-06 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-004-BE-03 |
| SecureRandom | ST-PLT01-008-BE-01 | ST-CUS01-004-BE-04 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS01-004-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-004-BE-01, ST-CUS01-004-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS01-004-BE-09 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS01-004-BE-12 |
| ThreatNoteTemplate | ST-PLT01-005-IN-01 | ST-CUS01-004-IN-01 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS01-004-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| PublicTenantResolver | ST-CUS01-001-BE-05 | ST-CUS01-004-BE-01 |
| RegistrationHandle | ST-CUS01-003-BE-05 | ST-CUS01-004-BE-04 |
| FieldCipher | ST-CUS01-003-BE-08 | ST-CUS01-004-BE-04 |
| RegistrationRepository | ST-CUS01-003-BE-11 | ST-CUS01-004-BE-04 |
| TextMessagePort | ST-CUS01-011-BE-02 | ST-CUS01-004-BE-04 |
| ConnectorNotConfiguredException | ST-CUS01-011-BE-05 | ST-CUS01-004-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS01-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-004-BE-11 | TC-CUS01-004-S04 | OneTimeCodeConfig: values |
| 2 | ST-CUS01-004-BE-12 | supporting unit test | CreateOneTimeCodeMigration: up, down |
| 3 | ST-CUS01-004-BE-08 | supporting unit test | OneTimeCode: (model) |
| 4 | ST-CUS01-004-BE-10 | supporting unit test | CodeRateLimitedException: (429 with the wait left) |
| 5 | ST-CUS01-004-BE-06 | TC-CUS01-004-S03 | CodeAttemptsPolicy: assertCanRequest, recordWrong, isLocked |
| 6 | ST-CUS01-004-BE-09 | supporting unit test | OneTimeCodeRepository: insert, supersedeOlder, latestFor, addTry, markUsedIfOpen, markUnsent |
| 7 | ST-CUS01-004-BE-04 | TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01 | OneTimeCodeService: request |
| 8 | ST-CUS01-004-BE-05 | TC-CUS01-004-S02 | OneTimeCodeHasher: hash, matches |
| 9 | ST-CUS01-004-BE-07 | supporting unit test | MobileMasker: forDisplay |
| 10 | ST-CUS01-004-BE-02 | supporting unit test | CodeRequestDto: fields |
| 11 | ST-CUS01-004-BE-03 | supporting unit test | CodeRequestTransformer: toResponse |
| 12 | ST-CUS01-004-BE-01 | TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04, TC-CUS01-004-C02 | OneTimeCodeController: request |
| 13 | ST-CUS01-004-IN-01 | TC-CUS01-004-S05 | CustomerSignInThreatNote: walkThrough |

## 5. The sub-tasks

### ST-CUS01-004-BE-01 OneTimeCodeController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/one-time-code.controller.spec.ts`. |
| Classes and methods | OneTimeCodeController: request |
| What to do | `request`:<br>1. Public route; tenant from the registration handle (PublicTenantResolver).<br>2. IdempotencyInterceptor: a double tap sends one text message only.<br>3. CodeRequestDto: registrationId, Idempotency-Key 16 to 64 characters.<br>4. OneTimeCodeService.request.<br>5. Answer: resendAfterSeconds and the masked number.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); OneTimeCodeService.request (ST-CUS01-004-BE-04); PublicTenantResolver (ST-CUS01-001-BE-05); CodeRequestDto (ST-CUS01-004-BE-02); CodeRequestTransformer (ST-CUS01-004-BE-03) |
| Test first | Cases TC-CUS01-004-C02, TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-C02, TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-02 CodeRequestDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/identity/code-request.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/code-request.dto.spec.ts`. |
| Classes and methods | CodeRequestDto: fields |
| What to do | 1. The fields of API-AUTH-02 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field registrationId : string : required yes : From API-AUTH-01<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/code-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-03 CodeRequestTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/code-request.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/code-request.transformer.spec.ts`. |
| Classes and methods | CodeRequestTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{resendAfterSeconds, maskedMobile}}, for example 30 and +91 98XXXX4821<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/code-request.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-04 OneTimeCodeService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/one-time-code.service.ts` (new). Test file: `backend/libs/identity/src/services/one-time-code.service.spec.ts`. |
| Classes and methods | OneTimeCodeService: request |
| What to do | **Call NeutralAnswerPolicy.respond** (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11) for control A07; do not rebuild it.<br>`request`:<br>1. RegistrationHandle.open and RegistrationRepository.findByHandleHash; an unknown or used-up one gives 409.<br>2. TextMessagePort.isConfigured for the tenant; if not, ConnectorNotConfiguredException (503) and SecurityEventEmitter.emit (alarm).<br>3. CodeAttemptsPolicy.assertCanRequest: 30 seconds since the last request and 5 an hour for the number (RateLimiter.hit on the number hash, CachePort.setIfAbsent for the wait); over the limit throw CodeRateLimitedException with the wait left and the same body whether or not the number has an account (NeutralAnswerPolicy.respond).<br>4. SecureRandom.digits for the code; OneTimeCodeHasher.hash.<br>5. In one TransactionHelper.run: OneTimeCodeRepository.supersedeOlder and insert, FieldCipher.encrypt the code for the job, OutboxWriter.add('sms.send-code'), AuditWriter.record (masked number, result).<br>6. Return the wait and MobileMasker.forDisplay. |
| Depends on | RegistrationHandle.open (ST-CUS01-003-BE-05); TextMessagePort.isConfigured (ST-CUS01-011-BE-02); CodeAttemptsPolicy.assertCanRequest (ST-CUS01-004-BE-06); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); CachePort.setIfAbsent (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); SecureRandom.digits (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01); OneTimeCodeHasher.hash (ST-CUS01-004-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); RegistrationRepository.findByHandleHash (ST-CUS01-003-BE-11); ConnectorNotConfiguredException (ST-CUS01-011-BE-05); CodeRateLimitedException (ST-CUS01-004-BE-10); OneTimeCodeRepository.supersedeOlder (ST-CUS01-004-BE-09); FieldCipher.encrypt (ST-CUS01-003-BE-08); MobileMasker.forDisplay (ST-CUS01-004-BE-07) |
| Test first | Cases TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code.service.ts` |
| OWASP | A07 · AC-SEC-CUS-02-02 · A code request reveals no more than the screen's own states and repeated requests are limited |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS01-004. |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01). The security test TC-CUS01-004-S01 of AC-SEC-CUS-02-02 passes, and `@owasp A07 AC-SEC-CUS-02-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-05 OneTimeCodeHasher

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/one-time-code-hasher.service.ts` (new). Test file: `backend/libs/identity/src/services/one-time-code-hasher.service.spec.ts`. |
| Classes and methods | OneTimeCodeHasher: hash, matches |
| What to do | **Call SecureRandom.digits** (LLD-EPIC-PLT-01, ST-PLT01-008-BE-01) for control A02; do not rebuild it.<br>`hash`: Keyed hash (HmacSigner.sign, key from KeyServicePort) over the code and the code record id; matches compares in constant time (HmacSigner.verify). The code itself is never kept.<br>`matches`:<br>1. Hash the typed code the same way as hash(); compare with HmacSigner.verify (constant time).<br>2. Return true or false only; never log the typed code or the stored hash. |
| Depends on | HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) |
| Test first | Cases TC-CUS01-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code-hasher.service.ts` |
| OWASP | A02 · AC-SEC-CUS-04-01 · The code is made from the secure random source, stored only as a keyed hash and never in a response, log line or error body |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-S02). The security test TC-CUS01-004-S02 of AC-SEC-CUS-04-01 passes, and `@owasp A02 AC-SEC-CUS-04-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-06 CodeAttemptsPolicy

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/policies/code-attempts.policy.ts` (new). Test file: `backend/libs/identity/src/policies/code-attempts.policy.spec.ts`. |
| Classes and methods | CodeAttemptsPolicy: assertCanRequest, recordWrong, isLocked |
| What to do | **Call RateLimiter.hit** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01) for control A07; do not rebuild it.<br>`assertCanRequest`:<br>1. Read the wait and the hourly limit from OneTimeCodeConfig.<br>2. 30 seconds since the last request for the number and 5 an hour (RateLimiter.hit on the number hash).<br>3. Over a limit: throw CodeRateLimitedException with the wait left; the body is the same whether or not the number has an account.<br>`recordWrong`:<br>1. OneTimeCodeRepository.addTry; when tries reach the limit in OneTimeCodeConfig set locked_until.<br>2. Return the tries left.<br>`isLocked`: True when locked_until is later than now (use the shared day and time helper); false otherwise. |
| Depends on | OneTimeCodeConfig (ST-CUS01-004-BE-11); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); CodeRateLimitedException (ST-CUS01-004-BE-10); OneTimeCodeRepository.addTry (ST-CUS01-004-BE-09) |
| Test first | Cases TC-CUS01-004-S03. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/code-attempts.policy.ts` |
| OWASP | A07 · AC-SEC-CUS-04-02 · Code requests over the limit are refused with the standard error that does not say whether the number has an account |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-S03). The security test TC-CUS01-004-S03 of AC-SEC-CUS-04-02 passes, and `@owasp A07 AC-SEC-CUS-04-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-07 MobileMasker

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/services/mobile-masker.service.ts` (new). Test file: `backend/libs/identity/src/services/mobile-masker.service.spec.ts`. |
| Classes and methods | MobileMasker: forDisplay |
| What to do | `forDisplay`:<br>1. Show +91 and the first two digits, then XXXX, then the last four: +91 98XXXX4821.<br>2. Every response or audit entry that names a number uses this and nothing else. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-masker.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-08 OneTimeCode

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/models/one-time-code.model.ts` (new). Test file: `backend/libs/identity/src/models/one-time-code.model.spec.ts`. |
| Classes and methods | OneTimeCode: (model) |
| What to do | 1. LLD says: (model)<br>2. Table one_time_code: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>3. Rule: Only the keyed hash of the code; a conditional update (status = issued) marks it used so one caller wins |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/one-time-code.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-09 OneTimeCodeRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/repositories/one-time-code/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/one-time-code/contract.spec.ts`. |
| Classes and methods | OneTimeCodeRepository: insert, supersedeOlder, latestFor, addTry, markUsedIfOpen, markUnsent |
| What to do | `insert`:<br>1. Insert the row(s) for table one_time_code; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`supersedeOlder`:<br>1. Change table one_time_code with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`latestFor`:<br>1. Read table one_time_code by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`addTry`:<br>1. Change table one_time_code with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`markUsedIfOpen`:<br>1. Change table one_time_code with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`markUnsent`:<br>1. Change table one_time_code with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent) |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); OneTimeCode (ST-CUS01-004-BE-08) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/one-time-code/contract.ts` |
| Date rule | Compare dates and times only through the shared day helper; test with the clock at 23:00 local time and at the exact limit. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-10 CodeRateLimitedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/code-rate-limited.exception.ts` (new). Test file: `backend/libs/identity/src/errors/code-rate-limited.exception.spec.ts`. |
| Classes and methods | CodeRateLimitedException: (429 with the wait left) |
| What to do | 1. LLD says: (429 with the wait left)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/code-rate-limited.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-11 OneTimeCodeConfig

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/one-time-code.ts` (new). Test file: `backend/config/one-time-code.spec.ts`. |
| Classes and methods | OneTimeCodeConfig: values |
| What to do | **New control A05, built here:** Code life, tries, wait and requests per hour come from typed central configuration.<br>1. values: code length 6, life 5 minutes, tries 5, resend wait 30 seconds, requests per hour 5 (suggested; confirm with the tenant).<br>2. Read from environment settings with these as defaults; validate at start-up; the numbers are never written in a service. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS01-004-S04. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/one-time-code.ts` |
| OWASP | A05 · AC-SEC-CUS-01-X-02 · Code life, tries, wait and requests per hour come from typed central configuration |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-S04). The security test TC-CUS01-004-S04 of AC-SEC-CUS-01-X-02 passes, and `@owasp A05 AC-SEC-CUS-01-X-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-BE-12 CreateOneTimeCodeMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts` (new). |
| Classes and methods | CreateOneTimeCodeMigration: up, down |
| What to do | `up`:<br>1. Create table one_time_code with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of one_time_code: id, tenant_id, registration_id, code_hash, issued_at, expires_at, tries, locked_until, status (issued, used, superseded, expired, locked, unsent)<br>`down`: Drop one_time_code in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS01-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-004-IN-01 CustomerSignInThreatNote

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `docs/foundation/threat-notes/customer-sign-in.md` (new). |
| Classes and methods | CustomerSignInThreatNote: walkThrough |
| What to do | **Call ThreatNoteTemplate.copyFor** (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) for control A04; do not rebuild it.<br>Copy the platform threat note template and fill the three abuse cases: code guessing (5 tries, lock, 5 minute life), number harvesting (neutral answer, same time), text message pumping (30 second wait, 5 an hour, address limit). Reviewer signs once. |
| Depends on | ThreatNoteTemplate.copyFor (LLD-EPIC-PLT-01, ST-PLT01-005-IN-01) |
| Test first | Cases TC-CUS01-004-S05. Review: the reviewer signs the document once; no test code. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/docs/foundation/threat-notes/customer-sign-in.md` |
| OWASP | A04 · AC-SEC-CUS-01-X-03 · A threat note lists code guessing, number harvesting and text message pumping with the control for each |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-004-S05). The security test TC-CUS01-004-S05 of AC-SEC-CUS-01-X-03 passes, and `@owasp A04 AC-SEC-CUS-01-X-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-004-BE-01 | AC-US-CUS01-004-01, AC-US-CUS01-004-02, {blue}AC-US-CUS01-004-03, {blue}AC-US-CUS01-004-04 | TC-CUS01-004-P01, TC-CUS01-004-P02, TC-CUS01-004-P03, TC-CUS01-004-P04, TC-CUS01-004-C02 | `backend/apps/customer-api/src/controllers/identity/one-time-code.controller.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-02 | - | - | `backend/apps/customer-api/src/dtos/identity/code-request.dto.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-03 | - | - | `backend/apps/customer-api/src/transformer/code-request.transformer.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-04 | AC-US-CUS01-004-01, AC-US-CUS01-004-02, {blue}AC-US-CUS01-004-03, {blue}AC-US-CUS01-004-04, AC-US-CUS01-004-05 | TC-CUS01-004-J01, TC-CUS01-004-J02, TC-CUS01-004-J03, TC-CUS01-004-J04, TC-CUS01-004-S01 | `backend/libs/identity/src/services/one-time-code.service.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-05 | AC-US-CUS01-004-06 | TC-CUS01-004-S02 | `backend/libs/identity/src/services/one-time-code-hasher.service.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-06 | AC-US-CUS01-004-07 | TC-CUS01-004-S03 | `backend/libs/identity/src/policies/code-attempts.policy.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-07 | - | - | `backend/libs/identity/src/services/mobile-masker.service.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-08 | - | - | `backend/libs/identity/src/models/one-time-code.model.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-09 | - | - | `backend/libs/identity/src/repositories/one-time-code/contract.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-10 | - | - | `backend/libs/identity/src/errors/code-rate-limited.exception.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-11 | AC-US-CUS01-004-08 | TC-CUS01-004-S04 | `backend/config/one-time-code.ts` | section 6, slice 4 |
| ST-CUS01-004-BE-12 | - | - | `backend/migrations/YYYYMMDDHHmm_create_one_time_code_table.ts` | section 6, slice 4 |
| ST-CUS01-004-IN-01 | AC-US-CUS01-004-09 | TC-CUS01-004-S05 | `docs/foundation/threat-notes/customer-sign-in.md` | section 6, slice 4 |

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
| P-5 | Numbers for the code: 6 digits, 5 minutes, 5 tries, 30 seconds, 5 requests an hour | {blue}Suggested in the stories; kept in OneTimeCodeConfig; confirm with the tenant{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
