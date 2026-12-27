# Sub-tasks · US-CUS01-003 Platform registers a customer with name, number and consent

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-003 Platform registers a customer with name, number and consent |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 13 (5 security) |
| Contracts | API-AUTH-01 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-003-01 | AC-CUS-02-02 | Given no name, when API-AUTH-01 is called, then it answers 422 VALIDATION_FAILED naming the name field and nothing is saved. | TC-CUS01-003-J01 | TC-CUS01-003-P01 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-02 | AC-CUS-02-03 | Given a number that is not ten digits (a leading +91 is allowed), when it is called, then it answers 422 naming the mobile field and nothing is saved. | TC-CUS01-003-J02 | TC-CUS01-003-P02 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-03 | AC-CUS-02-04 | Given the learning record choice is not true, when it is called, then the call is refused and nothing is saved. | TC-CUS01-003-J03 | TC-CUS01-003-P03 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-04 | AC-CUS-02-05 | Given valid fields, when it is called, then the consent choices are recorded with the registration and a registrationId is returned before any code is sent. | TC-CUS01-003-J04 | TC-CUS01-003-P04 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-05 | AC-CUS-02-07 | Given a signed dealer token, when the registration is stored, then the customer is linked to that dealer and the body cannot name another dealer. | TC-CUS01-003-J05 | TC-CUS01-003-P05 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-06 | AC-CUS-02-08 | Given the mobile number is already registered, when it is called, then the answer is `alreadyRegistered: true` and no second Customer ID or registration is made. | TC-CUS01-003-J06 | TC-CUS01-003-P06 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-07 | AC-CUS-03-03 | Given the optional choices, when the customer sends them ticked or unticked, then both are stored as sent and the customer may continue with either or both unticked. | TC-CUS01-003-J07 | TC-CUS01-003-P07 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-08 | AC-CUS-03-05 | Given the registration is completed, when the data is read, then it holds no field for a child, an Aadhaar or other identity document number, or a face or voice recording. | TC-CUS01-003-J08 | TC-CUS01-003-P08 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-09 | AC-SEC-CUS-02-01 | Given a name or number with hostile strings, when it is called, then the value is refused or treated as plain text, nothing is stored as code and no query changes. | TC-CUS01-003-S01 (security) | - | ST-CUS01-003-BE-02 |
| AC-US-CUS01-003-10 | AC-SEC-CUS-02-03 | Given a registration stored, when the data store is read, then name and mobile number are encrypted with a keyed hash for lookup, and they do not appear in logs or error bodies. | TC-CUS01-003-S02 (security) | - | ST-CUS01-003-BE-08 |
| AC-US-CUS01-003-11 | AC-SEC-CUS-02-04 | Given the register call is sent twice (double tap, retry), when the second arrives, then no second registration is made. | TC-CUS01-003-S03 (security) | - | ST-CUS01-003-BE-01 |
| AC-US-CUS01-003-12 | AC-SEC-CUS-02-05 | Given valid fields, when it is sent without the signed dealer token or with a token of another tenant, then it is refused and the refusal is written to the security log. | TC-CUS01-003-S04 (security) | - | ST-CUS01-003-BE-04 |
| AC-US-CUS01-003-13 | AC-SEC-CUS-02-07 | Given a registration, when it is made, then an audit entry records who (masked number), what (registration, consent choices), when and result. | TC-CUS01-003-S05 (security) | - | ST-CUS01-003-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-01 | TC-CUS01-003-C01 | ST-CUS01-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS01-003-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS01-003-BE-11, ST-CUS01-003-BE-12 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CUS01-003-BE-04, ST-CUS01-003-BE-05, ST-CUS01-003-BE-07 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS01-003-BE-01 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-CUS01-003-BE-05, ST-CUS01-003-BE-07, ST-CUS01-003-BE-08 |
| LogMasker | ST-PLT01-011-BE-02 | ST-CUS01-003-BE-13 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS01-003-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-003-BE-03, ST-CUS01-003-BE-13 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-003-BE-01, ST-CUS01-003-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS01-003-BE-11, ST-CUS01-003-BE-12 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS01-003-BE-14 |
| TokenFactory | ST-PLT01-008-BE-03 | ST-CUS01-003-BE-05 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS01-003-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| PublicTenantResolver | ST-CUS01-001-BE-05 | ST-CUS01-003-BE-04 |
| InvalidDealerTokenException | ST-CUS01-001-BE-13 | ST-CUS01-003-BE-04, ST-CUS01-003-BE-05 |
| ConsentService | ST-CUS01-002-BE-06 | ST-CUS01-003-BE-04 |
| CustomerIdGenerator | ST-CUS01-005-BE-07 | ST-CUS01-003-BE-10 |

## 4. Work order (test first)

Start with card ST-CUS01-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-003-BE-14 | supporting unit test | CreateRegistrationTablesMigration: up, down |
| 2 | ST-CUS01-003-BE-09 | supporting unit test | Registration: (model) |
| 3 | ST-CUS01-003-BE-10 | supporting unit test | Customer: (model) |
| 4 | ST-CUS01-003-BE-06 | supporting unit test | MobileNumberPolicy: normalize |
| 5 | ST-CUS01-003-BE-11 | supporting unit test | RegistrationRepository: insert, findByHandleHash, markUsed |
| 6 | ST-CUS01-003-BE-12 | supporting unit test | CustomerRepository: findByMobileHash, insert, findById, setLanguage |
| 7 | ST-CUS01-003-BE-04 | TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05 | RegistrationService: register |
| 8 | ST-CUS01-003-BE-05 | supporting unit test | RegistrationHandle: issue, open |
| 9 | ST-CUS01-003-BE-07 | supporting unit test | MobileLookupHasher: hash |
| 10 | ST-CUS01-003-BE-08 | TC-CUS01-003-S02 | FieldCipher: encrypt, decrypt |
| 11 | ST-CUS01-003-BE-13 | supporting unit test | SensitiveFieldList: names |
| 12 | ST-CUS01-003-BE-02 | TC-CUS01-003-S01 | RegisterDto: fields |
| 13 | ST-CUS01-003-BE-03 | supporting unit test | RegistrationTransformer: toResponse |
| 14 | ST-CUS01-003-BE-01 | TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03, TC-CUS01-003-C01 | RegistrationController: register |
| 15 | ST-CUS01-003-BE-15 | supporting unit test | TenancyProbe: crossTenantRead, crossTenantWrite |

## 5. The sub-tasks

### ST-CUS01-003-BE-01 RegistrationController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/identity/registration.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/registration.controller.spec.ts`. |
| Classes and methods | RegistrationController: register |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`register`:<br>1. Public route.<br>2. IdempotencyInterceptor (Idempotency-Key header): a double tap or retry returns the first answer, no second registration.<br>3. RegisterDto through StrictValidationPipe: name 2 to 80, mobile pattern, learningRecord must be true, language en or hi.<br>4. RegistrationService.register.<br>5. RegistrationTransformer returns registrationId and alreadyRegistered only.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); RegistrationService.register (ST-CUS01-003-BE-04); RegisterDto (ST-CUS01-003-BE-02); RegistrationTransformer (ST-CUS01-003-BE-03) |
| Test first | Cases TC-CUS01-003-C01, TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/registration.controller.ts` |
| OWASP | A04 · AC-SEC-CUS-02-04 · A register call sent twice makes no second registration |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-003-C01, TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03). The security test TC-CUS01-003-S03 of AC-SEC-CUS-02-04 passes, and `@owasp A04 AC-SEC-CUS-02-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-02 RegisterDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/dtos/identity/register.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/register.dto.spec.ts`. |
| Classes and methods | RegisterDto: fields |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>1. The fields of API-AUTH-01 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field name : string 2 to 80 : required yes : Plain text; stored encrypted<br>4. field mobile : string, 10 digits, optional leading +91 (pattern ^\+?[0-9]{10,13}$) : required yes : Stored encrypted with a keyed hash for lookup<br>5. field dealerToken : string : required yes : The signed value from the QR address; fixes tenant and dealer<br>6. field language : en / hi : required no : The language the customer is using<br>7. field consent : {learningRecord: true, messages: boolean, improveLessons: boolean} : required yes : learningRecord must be true<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS01-003-S01. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/register.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-02-01 · Name or number with hostile strings is refused or stored as plain text; no query changes |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-003-S01). The security test TC-CUS01-003-S01 of AC-SEC-CUS-02-01 passes, and `@owasp A03 AC-SEC-CUS-02-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-03 RegistrationTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/registration.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/registration.transformer.spec.ts`. |
| Classes and methods | RegistrationTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 201 {data:{registrationId, alreadyRegistered}}; nothing is made a customer until the code is checked (API-AUTH-03)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/registration.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-04 RegistrationService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/registration.service.ts` (new). Test file: `backend/libs/identity/src/services/registration.service.spec.ts`. |
| Classes and methods | RegistrationService: register |
| What to do | **Call AuditWriter.recordRefusal** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A01; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`register`:<br>1. Dealer and tenant come from PublicTenantResolver (signed dealer token); if absent or of another tenant refuse with InvalidDealerTokenException, AuditWriter.recordRefusal.<br>2. MobileNumberPolicy.normalize, MobileLookupHasher.hash, CustomerRepository.findByMobileHash.<br>3. Known number: store nothing new; RegistrationRepository.insert a sign-in handle row with the customer linked; return alreadyRegistered true.<br>4. New number: in one TransactionHelper.run: FieldCipher.encrypt name and number, RegistrationRepository.insert, ConsentService.record, AuditWriter.record with the masked number, the choices and the result.<br>5. Return RegistrationHandle.issue. |
| Depends on | PublicTenantResolver.resolve (ST-CUS01-001-BE-05); MobileNumberPolicy.normalize (ST-CUS01-003-BE-06); MobileLookupHasher.hash (ST-CUS01-003-BE-07); CustomerRepository.findByMobileHash (ST-CUS01-003-BE-12); FieldCipher.encrypt (ST-CUS01-003-BE-08); ConsentService.record (ST-CUS01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); InvalidDealerTokenException (ST-CUS01-001-BE-13); RegistrationRepository.insert (ST-CUS01-003-BE-11); RegistrationHandle.issue (ST-CUS01-003-BE-05) |
| Test first | Cases TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration.service.ts` |
| OWASP | A01, A09 · AC-SEC-CUS-02-05; AC-SEC-CUS-02-07 · A register call without the signed dealer token, or with one of another tenant, is refused and written to the security log; A registration writes an audit entry with the masked number, choices, time and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS01-003. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05). The security test TC-CUS01-003-S04 of AC-SEC-CUS-02-05 passes, and `@owasp A01 AC-SEC-CUS-02-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-003-S05 of AC-SEC-CUS-02-07 passes, and `@owasp A09 AC-SEC-CUS-02-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-05 RegistrationHandle

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/registration-handle.service.ts` (new). Test file: `backend/libs/identity/src/services/registration-handle.service.spec.ts`. |
| Classes and methods | RegistrationHandle: issue, open |
| What to do | `issue`: TokenFactory.create for the random part, then HmacSigner.sign over tenant and random part with the handle key (KeyServicePort.getKey); only the hash of the random part is stored (TokenFactory.hashForStore).<br>`open`: HmacSigner.verify, return tenant and hash; a changed value gives InvalidDealerTokenException. |
| Depends on | TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); InvalidDealerTokenException (ST-CUS01-001-BE-13) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration-handle.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-06 MobileNumberPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/policies/mobile-number.policy.ts` (new). Test file: `backend/libs/identity/src/policies/mobile-number.policy.spec.ts`. |
| Classes and methods | MobileNumberPolicy: normalize |
| What to do | `normalize`:<br>1. Accept the pattern ^\+?[0-9]{10,13}$ (API-AUTH-01).<br>2. Remove a leading +91 or 91 so that ten digits are left; refuse anything else with a 422 naming the field.<br>3. Return the ten digits; every lookup and hash uses only this value. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/mobile-number.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-07 MobileLookupHasher

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/mobile-lookup-hasher.service.ts` (new). Test file: `backend/libs/identity/src/services/mobile-lookup-hasher.service.spec.ts`. |
| Classes and methods | MobileLookupHasher: hash |
| What to do | `hash`:<br>1. HmacSigner.sign over the ten digits with the lookup key from KeyServicePort.getKey (key never in code or logs).<br>2. Return the hash as text; the same number gives the same hash inside one tenant, so the same Customer ID is found on kiosk and phone. |
| Depends on | HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); Customer (ST-CUS01-003-BE-10) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-08 FieldCipher

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/infrastructure/src/services/field-cipher.service.ts` (new). Test file: `backend/libs/infrastructure/src/services/field-cipher.service.spec.ts`. |
| Classes and methods | FieldCipher: encrypt, decrypt |
| What to do | **New control A02, built here:** Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies.<br>`encrypt`:<br>1. Get the data key from KeyServicePort.getKey; never keep the key in code, a log or a response.<br>2. Encrypt with an authenticated cipher and a new random value for each call; return the stored form (version, value).<br>3. Name and number use this; the one-time code in the outbox payload uses it too.<br>`decrypt`:<br>1. Read the version, get the matching key, decrypt and check the tag.<br>2. A value that fails the check throws; nothing is returned half-decrypted. The result is never logged. |
| Depends on | KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04) |
| Test first | Cases TC-CUS01-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/infrastructure/src/services/field-cipher.service.ts` |
| OWASP | A02 · AC-SEC-CUS-02-03 · Name and mobile number are encrypted with a keyed hash for lookup and are not in logs or error bodies |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-003-S02). The security test TC-CUS01-003-S02 of AC-SEC-CUS-02-03 passes, and `@owasp A02 AC-SEC-CUS-02-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-09 Registration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/models/registration.model.ts` (new). Test file: `backend/libs/identity/src/models/registration.model.spec.ts`. |
| Classes and methods | Registration: (model) |
| What to do | 1. LLD says: (model)<br>2. Table registration: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at<br>3. Rule: Name and mobile encrypted by FieldCipher; mobile_hash is a keyed hash for lookup; unique on tenant and mobile_hash for status not used |
| Depends on | FieldCipher (ST-CUS01-003-BE-08) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/registration.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-10 Customer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/models/customer.model.ts` (new). Test file: `backend/libs/identity/src/models/customer.model.spec.ts`. |
| Classes and methods | Customer: (model) |
| What to do | 1. LLD says: (model)<br>2. Table customer: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at<br>3. Rule: One row per tenant and mobile_hash; Customer ID from CustomerIdGenerator; never deleted by this epic |
| Depends on | CustomerIdGenerator (ST-CUS01-005-BE-07) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/customer.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-11 RegistrationRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/repositories/registration/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/registration/contract.spec.ts`. |
| Classes and methods | RegistrationRepository: insert, findByHandleHash, markUsed |
| What to do | `insert`:<br>1. Insert the row(s) for table registration; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at<br>`findByHandleHash`:<br>1. Read table registration by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at<br>`markUsed`:<br>1. Change table registration with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); Registration (ST-CUS01-003-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/registration/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-12 CustomerRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/repositories/customer/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/customer/contract.spec.ts`. |
| Classes and methods | CustomerRepository: findByMobileHash, insert, findById, setLanguage |
| What to do | `findByMobileHash`:<br>1. Read table customer by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at<br>`insert`:<br>1. Insert the row(s) for table customer; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at<br>`findById`:<br>1. Read table customer by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at<br>`setLanguage`:<br>1. Change table customer with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); Customer (ST-CUS01-003-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/customer/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-13 SensitiveFieldList

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/common/src/constants/sensitive-field-list.ts` (extend). Test file: `backend/libs/common/src/constants/sensitive-field-list.spec.ts`. |
| Classes and methods | SensitiveFieldList: names |
| What to do | Add the names used by this epic: name, mobile, code, registrationId handle, dealerToken (platform LogMasker and ResponseMapper read this list). |
| Depends on | LogMasker (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/common/src/constants/sensitive-field-list.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-14 CreateRegistrationTablesMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts` (new). |
| Classes and methods | CreateRegistrationTablesMigration: up, down |
| What to do | `up`:<br>1. Create table registration with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of registration: id, tenant_id, handle_hash, dealer_id, device_kind (kiosk or phone), language, name_encrypted, mobile_encrypted, mobile_hash, customer_id (null until verified), status (new, code-requested, used), created_at<br>3. Create table customer with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of customer: id, tenant_id, customer_code (the Customer ID), dealer_id, name_encrypted, mobile_encrypted, mobile_hash, language, created_at<br>`down`: Drop registration, customer in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12); Customer (ST-CUS01-003-BE-10) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-003-BE-15 TenancyProbe

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/tenancy/tenancy-probe.ts` (extend). Test file: `backend/tests/tenancy/tenancy-probe.spec.ts`. |
| Classes and methods | TenancyProbe: crossTenantRead, crossTenantWrite |
| What to do | `crossTenantRead`:<br>1. Add registration, customer, one_time_code, consent_notice and consent_record to the probe list.<br>2. As tenant B read rows made by tenant A: expect no row and no error text that names the other tenant.<br>`crossTenantWrite`: As tenant B try to update or delete a row of tenant A in each table above: expect zero rows changed. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS01-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-003-BE-01 | AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-11 | TC-CUS01-003-P01, TC-CUS01-003-P02, TC-CUS01-003-P03, TC-CUS01-003-P04, TC-CUS01-003-P05, TC-CUS01-003-P06, TC-CUS01-003-P07, TC-CUS01-003-P08, TC-CUS01-003-S03, TC-CUS01-003-C01 | `backend/apps/customer-api/src/controllers/identity/registration.controller.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-02 | AC-US-CUS01-003-09 | TC-CUS01-003-S01 | `backend/apps/customer-api/src/dtos/identity/register.dto.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-03 | - | - | `backend/apps/customer-api/src/transformer/registration.transformer.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-04 | AC-US-CUS01-003-01, AC-US-CUS01-003-02, AC-US-CUS01-003-03, AC-US-CUS01-003-04, AC-US-CUS01-003-05, AC-US-CUS01-003-06, AC-US-CUS01-003-07, AC-US-CUS01-003-08, AC-US-CUS01-003-12, AC-US-CUS01-003-13 | TC-CUS01-003-J01, TC-CUS01-003-J02, TC-CUS01-003-J03, TC-CUS01-003-J04, TC-CUS01-003-J05, TC-CUS01-003-J06, TC-CUS01-003-J07, TC-CUS01-003-J08, TC-CUS01-003-S04, TC-CUS01-003-S05 | `backend/libs/identity/src/services/registration.service.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-05 | - | - | `backend/libs/identity/src/services/registration-handle.service.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-06 | - | - | `backend/libs/identity/src/policies/mobile-number.policy.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-07 | - | - | `backend/libs/identity/src/services/mobile-lookup-hasher.service.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-08 | AC-US-CUS01-003-10 | TC-CUS01-003-S02 | `backend/libs/infrastructure/src/services/field-cipher.service.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-09 | - | - | `backend/libs/identity/src/models/registration.model.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-10 | - | - | `backend/libs/identity/src/models/customer.model.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-11 | - | - | `backend/libs/identity/src/repositories/registration/contract.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-12 | - | - | `backend/libs/identity/src/repositories/customer/contract.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-13 | - | - | `backend/libs/common/src/constants/sensitive-field-list.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-14 | - | - | `backend/migrations/YYYYMMDDHHmm_create_registration_and_customer_tables.ts` | section 6, slice 3 |
| ST-CUS01-003-BE-15 | - | - | `backend/tests/tenancy/tenancy-probe.ts` | section 6, slice 3 |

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
| P-2 | FieldCipher (field encryption) is not in the platform register | {blue}Add it to LLD-EPIC-PLT-01 (libs/infrastructure, methods encrypt, decrypt); here it is marked New{/blue} | open |
| P-8 | Registration handle is a signed opaque value, not a plain id | {blue}Accept; keeps the tenant filter working before sign-in{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
