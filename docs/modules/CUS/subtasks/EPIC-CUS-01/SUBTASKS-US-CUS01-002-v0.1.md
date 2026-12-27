# Sub-tasks · US-CUS01-002 Platform serves the consent notice and keeps the withdrawal of a choice

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-002 Platform serves the consent notice and keeps the withdrawal of a choice |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 15 |
| Acceptance criteria | 11 (6 security) |
| Contracts | API-AUTH-01, API-AUTH-07, API-AUTH-08 |
| Items decided later (TBD) | TBD-CUS01-01, TBD-CUS01-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-002-01 | AC-CUS-03-01 | Given the consent screen opens, when API-AUTH-08 is called, then it returns the short summary, the three choices, the never-kept note and the full text link in the customer's language. | TC-CUS01-002-J01 | TC-CUS01-002-P01 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-02 | AC-CUS-03-02 | Given the choices, when the notice is returned, then the learning record is marked needed and cannot be switched off. | TC-CUS01-002-J02 | TC-CUS01-002-P02 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-03 | AC-CUS-03-04 | Given the notice, when it is returned, then it says nothing is kept about children, no Aadhaar number and no face or voice recordings. | TC-CUS01-002-J03 | TC-CUS01-002-P03 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-04 | AC-CUS-03-06 | Given a customer who ticked messages, when they withdraw that choice (API-AUTH-07), then no message is sent to them afterwards; when they withdraw improving the lessons, their answers are no longer used for it. | TC-CUS01-002-J04 | TC-CUS01-002-P04 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-05 | AC-CUS-03-11 | Given the consent record is stored, when it is read, then it shows the choice per item, the notice version and language shown, and the time it was made. | TC-CUS01-002-J05 | TC-CUS01-002-P05 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-06 | AC-SEC-CUS-03-01 | Given the consent text is requested before any sign-in, when API-AUTH-08 is called, then it is served because it is on the public-route list; a withdrawal (API-AUTH-07) without a valid session is refused. | TC-CUS01-002-S01 (security) | - | ST-CUS01-002-BE-01 |
| AC-US-CUS01-002-07 | AC-SEC-CUS-03-02 | Given a withdrawal sent for another customer's record, when it is called, then it is refused and no record changes. | TC-CUS01-002-S02 (security) | - | ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-08 | AC-SEC-CUS-03-03 | Given a consent choice or its withdrawal, when it is made, then an audit entry records who, what, when and result and the entry cannot be changed afterwards. | TC-CUS01-002-S03 (security) | - | ST-CUS01-002-BE-06 |
| AC-US-CUS01-002-09 | AC-SEC-CUS-03-04 | Given consent records, when a response or log line is produced, then the consent record is masked or left out unless the owner of the record asks for it. | TC-CUS01-002-S04 (security) | - | ST-CUS01-002-BE-05 |
| AC-US-CUS01-002-10 | AC-SEC-CUS-03-05 | Given the withdrawal is sent twice, when the second call arrives, then it has no second effect and no error is shown to the customer. | TC-CUS01-002-S05 (security) | - | ST-CUS01-002-BE-01 |
| AC-US-CUS01-002-11 | AC-SEC-CUS-03-06 | Given consent text from the tenant that contains markup or script, when it is returned, then it is plain text. | TC-CUS01-002-S06 (security) | - | ST-CUS01-002-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-07 | TC-CUS01-002-C07 | ST-CUS01-002-BE-01 |
| API-AUTH-08 | TC-CUS01-002-C08 | ST-CUS01-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AccessDeniedException | ST-PLT01-001-BE-15 | ST-CUS01-002-BE-06 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS01-002-BE-06 |
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS01-002-BE-06, ST-CUS01-002-BE-11, ST-CUS01-002-BE-12 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS01-002-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-002-BE-04, ST-CUS01-002-BE-05, ST-CUS01-002-BE-06 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS01-002-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS01-002-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-002-BE-01, ST-CUS01-002-BE-02, ST-CUS01-002-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS01-002-BE-06, ST-CUS01-002-BE-12 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS01-002-BE-14 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-CUS01-002-BE-06 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| PublicRoutes | ST-CUS01-001-BE-14 | ST-CUS01-002-BE-01 |
| RegistrationService | ST-CUS01-003-BE-04 | ST-CUS01-002-BE-06 |

## 4. Work order (test first)

Start with card ST-CUS01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-002-BE-14 | supporting unit test | CreateConsentTablesMigration: up, down |
| 2 | ST-CUS01-002-BE-09 | supporting unit test | ConsentNotice: (model) |
| 3 | ST-CUS01-002-BE-10 | supporting unit test | ConsentRecord: (model) |
| 4 | ST-CUS01-002-BE-13 | supporting unit test | NoticeNotFoundException: (404 standard error) |
| 5 | ST-CUS01-002-BE-08 | supporting unit test | ConsentChoicePolicy: assertWithdrawable |
| 6 | ST-CUS01-002-BE-11 | supporting unit test | ConsentNoticeRepository: findCurrent |
| 7 | ST-CUS01-002-BE-12 | supporting unit test | ConsentRecordRepository: insertChoices, findByOwner, switchOff |
| 8 | ST-CUS01-002-BE-06 | TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03 | ConsentService: notice, record, withdraw, isGiven |
| 9 | ST-CUS01-002-BE-07 | TC-CUS01-002-S06 | NoticeTextCleaner: clean |
| 10 | ST-CUS01-002-BE-02 | supporting unit test | ConsentNoticeQueryDto: fields |
| 11 | ST-CUS01-002-BE-03 | supporting unit test | ConsentWithdrawDto: fields |
| 12 | ST-CUS01-002-BE-04 | supporting unit test | ConsentNoticeTransformer: toResponse |
| 13 | ST-CUS01-002-BE-05 | TC-CUS01-002-S04 | ConsentChoicesTransformer: toResponse |
| 14 | ST-CUS01-002-BE-01 | TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05, TC-CUS01-002-C07, TC-CUS01-002-C08 | ConsentController: notice, withdraw |
| 15 | ST-CUS01-002-BE-15 | supporting unit test | ConsentNoticeSeed: seed |

## 5. The sub-tasks

### ST-CUS01-002-BE-01 ConsentController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/identity/consent.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/consent.controller.spec.ts`. |
| Classes and methods | ConsentController: notice, withdraw |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>**Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`notice`:<br>1. Public route (PublicRoutes).<br>2. ConsentNoticeQueryDto: language en or hi.<br>3. ConsentService.notice.<br>4. ConsentNoticeTransformer returns summary, three choices (learning record marked needed), never-kept note, full text, version.<br>`withdraw`:<br>1. Valid customer session required (SessionGuard and RouteGuard, global); a call without one is refused.<br>2. ConsentWithdrawDto: two booleans only.<br>3. IdempotencyInterceptor: a repeat returns the first answer.<br>4. ConsentService.withdraw.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ConsentService.notice (ST-CUS01-002-BE-06); SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); PublicRoutes (ST-CUS01-001-BE-14); ConsentNoticeQueryDto (ST-CUS01-002-BE-02); ConsentNoticeTransformer (ST-CUS01-002-BE-04); ConsentWithdrawDto (ST-CUS01-002-BE-03); ConsentChoicesTransformer (ST-CUS01-002-BE-05) |
| Test first | Cases TC-CUS01-002-C07, TC-CUS01-002-C08, TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/consent.controller.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-03-01; AC-SEC-CUS-03-05 · The consent text is public; a withdrawal without a valid session is refused; A withdrawal sent twice has no second effect and shows no error |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-002-C07, TC-CUS01-002-C08, TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05). The security test TC-CUS01-002-S01 of AC-SEC-CUS-03-01 passes, and `@owasp A01 AC-SEC-CUS-03-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-002-S05 of AC-SEC-CUS-03-05 passes, and `@owasp A04 AC-SEC-CUS-03-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-02 ConsentNoticeQueryDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.spec.ts`. |
| Classes and methods | ConsentNoticeQueryDto: fields |
| What to do | 1. The fields of API-AUTH-08 (name, type, required, rule):<br>2. field language (query) : en / hi : required no : Default is the tenant's first language<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-03 ConsentWithdrawDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.spec.ts`. |
| Classes and methods | ConsentWithdrawDto: fields |
| What to do | 1. The fields of API-AUTH-07 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field messages : boolean : required no : true withdraws the choice<br>4. field improveLessons : boolean : required no : true withdraws the choice<br>5. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-04 ConsentNoticeTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/consent-notice.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/consent-notice.transformer.spec.ts`. |
| Classes and methods | ConsentNoticeTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{noticeVersion, language, summary, choices:[{key, required, label, text}], neverKept, fullText}} (suggested shape); text is plain text<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-notice.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-05 ConsentChoicesTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/consent-choices.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/consent-choices.transformer.spec.ts`. |
| Classes and methods | ConsentChoicesTransformer: toResponse |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`toResponse`:<br>1. Return only what the contract answers: 200 {data:{consent}} with the choices now in force<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS01-002-S04. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-choices.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-03-04 · Consent records are masked or left out of responses and logs unless the owner asks |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-002-S04). The security test TC-CUS01-002-S04 of AC-SEC-CUS-03-04 passes, and `@owasp A02 AC-SEC-CUS-03-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-06 ConsentService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/consent.service.ts` (new). Test file: `backend/libs/identity/src/services/consent.service.spec.ts`. |
| Classes and methods | ConsentService: notice, record, withdraw, isGiven |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`notice`:<br>1. ConsentNoticeRepository.findCurrent for the tenant and language (tenant from the platform context, never from the request).<br>2. NoticeTextCleaner.clean on every text field (markup or script shown as plain text).<br>3. Return with the notice version; NoticeNotFoundException if none.<br>`record`: Called by RegistrationService inside its transaction: ConsentRecordRepository.insertChoices with the notice version and language shown; the learning record must be true.<br>`withdraw`:<br>1. Take the customer from the verified token, never from the body (a record of another customer cannot be named; any mismatch is AccessDeniedException).<br>2. ConsentChoicePolicy.assertWithdrawable (the learning record cannot be withdrawn).<br>3. In one TransactionHelper.run: ConsentRecordRepository.switchOff for the choices named (a choice already off is ignored) and AuditWriter.record who, what, when, result.<br>4. Return the choices now in force through ConsentChoicesTransformer (masked or left out by ResponseMapper).<br>`isGiven`:<br>1. Read the latest consent_record row of the customer for the choice (messages, improve-lessons or learning-record).<br>2. No row means not given (false). Answer true only when the latest row says given.<br>3. Every message sender calls this before it sends; the answer is read fresh each time. |
| Depends on | ConsentNoticeRepository.findCurrent (ST-CUS01-002-BE-11); NoticeTextCleaner.clean (ST-CUS01-002-BE-07); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ConsentChoicePolicy.assertWithdrawable (ST-CUS01-002-BE-08); ConsentRecordRepository.switchOff (ST-CUS01-002-BE-12); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); NoticeNotFoundException (ST-CUS01-002-BE-13); RegistrationService (ST-CUS01-003-BE-04); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15); ConsentChoicesTransformer (ST-CUS01-002-BE-05) |
| Test first | Cases TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/consent.service.ts` |
| OWASP | A01, A09 · AC-SEC-CUS-03-02; AC-SEC-CUS-03-03 · A withdrawal for another customer's record is refused and nothing changes (customer taken from the token only); Every consent choice and withdrawal writes an audit entry that cannot be changed |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-CUS01-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03). The security test TC-CUS01-002-S02 of AC-SEC-CUS-03-02 passes, and `@owasp A01 AC-SEC-CUS-03-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS01-002-S03 of AC-SEC-CUS-03-03 passes, and `@owasp A09 AC-SEC-CUS-03-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-07 NoticeTextCleaner

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/notice-text-cleaner.service.ts` (new). Test file: `backend/libs/identity/src/services/notice-text-cleaner.service.spec.ts`. |
| Classes and methods | NoticeTextCleaner: clean |
| What to do | **New control A03, built here:** Tenant consent text with markup or script is returned as plain text.<br>`clean`:<br>1. Take one text field; remove or escape every tag, script and event attribute so that only plain text is left.<br>2. Keep line breaks that belong to the text; remove control characters.<br>3. Return the cleaned text; never return the original string. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS01-002-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/notice-text-cleaner.service.ts` |
| OWASP | A03 · AC-SEC-CUS-03-06 · Tenant consent text with markup or script is returned as plain text |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-002-S06). The security test TC-CUS01-002-S06 of AC-SEC-CUS-03-06 passes, and `@owasp A03 AC-SEC-CUS-03-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-08 ConsentChoicePolicy

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/policies/consent-choice.policy.ts` (new). Test file: `backend/libs/identity/src/policies/consent-choice.policy.spec.ts`. |
| Classes and methods | ConsentChoicePolicy: assertWithdrawable |
| What to do | `assertWithdrawable`:<br>1. The learning record is always on and cannot be withdrawn: throw a standard 422 naming the field.<br>2. Messages and improve-lessons may be withdrawn; a choice that is already off is ignored without an error. |
| Depends on | none (can start at once) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/consent-choice.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-09 ConsentNotice

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/models/consent-notice.model.ts` (new). Test file: `backend/libs/identity/src/models/consent-notice.model.spec.ts`. |
| Classes and methods | ConsentNotice: (model) |
| What to do | 1. LLD says: (model)<br>2. Table consent_notice: id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at<br>3. Rule: Read only here; text is plain; sample wording until the tenant gives its own (TBD-CUS01-01) |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-notice.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-10 ConsentRecord

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/models/consent-record.model.ts` (new). Test file: `backend/libs/identity/src/models/consent-record.model.spec.ts`. |
| Classes and methods | ConsentRecord: (model) |
| What to do | 1. LLD says: (model)<br>2. Table consent_record: id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at<br>3. Rule: One row per choice; the learning record is always true; no field for a child, an identity document number, or a face or voice recording |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-record.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-11 ConsentNoticeRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/repositories/consent-notice/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/consent-notice/contract.spec.ts`. |
| Classes and methods | ConsentNoticeRepository: findCurrent |
| What to do | `findCurrent`:<br>1. Read table consent_notice by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ConsentNotice (ST-CUS01-002-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-notice/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-12 ConsentRecordRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/repositories/consent-record/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/identity/src/repositories/consent-record/contract.spec.ts`. |
| Classes and methods | ConsentRecordRepository: insertChoices, findByOwner, switchOff |
| What to do | `insertChoices`:<br>1. Insert the row(s) for table consent_record; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at<br>`findByOwner`:<br>1. Read table consent_record by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at<br>`switchOff`:<br>1. Change table consent_record with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ConsentRecord (ST-CUS01-002-BE-10) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-record/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-13 NoticeNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/notice-not-found.exception.ts` (new). Test file: `backend/libs/identity/src/errors/notice-not-found.exception.spec.ts`. |
| Classes and methods | NoticeNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/notice-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-14 CreateConsentTablesMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts` (new). |
| Classes and methods | CreateConsentTablesMigration: up, down |
| What to do | `up`:<br>1. Create table consent_notice with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of consent_notice: id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at<br>3. Create table consent_record with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>4. Columns of consent_record: id, tenant_id, customer_id or registration_id, choice (learning-record, messages, improve-lessons), given (true or false), notice_version, language_shown, changed_at<br>`down`: Drop consent_notice, consent_record in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-002-BE-15 ConsentNoticeSeed

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/seeds/consent-notice.sample.ts` (new). |
| Classes and methods | ConsentNoticeSeed: seed |
| What to do | `seed`:<br>1. Insert one consent_notice row per language (en, hi) with version, summary, the three choices, the never-kept note and the full text.<br>2. Sample wording only (suggested); the tenant's own wording is stored as data later, not in code. |
| Depends on | none (can start at once) |
| Test first | Unit test: the sample rows load once and twice with the same result. No case id of its own: it carries US-CUS01-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/seeds/consent-notice.sample.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-002-BE-01 | AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-06, AC-US-CUS01-002-10 | TC-CUS01-002-P01, TC-CUS01-002-P02, TC-CUS01-002-P03, TC-CUS01-002-P04, TC-CUS01-002-P05, TC-CUS01-002-S01, TC-CUS01-002-S05, TC-CUS01-002-C07, TC-CUS01-002-C08 | `backend/apps/customer-api/src/controllers/identity/consent.controller.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-02 | - | - | `backend/apps/customer-api/src/dtos/identity/consent-notice-query.dto.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-03 | - | - | `backend/apps/customer-api/src/dtos/identity/consent-withdraw.dto.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-04 | - | - | `backend/apps/customer-api/src/transformer/consent-notice.transformer.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-05 | AC-US-CUS01-002-09 | TC-CUS01-002-S04 | `backend/apps/customer-api/src/transformer/consent-choices.transformer.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-06 | AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-07, AC-US-CUS01-002-08 | TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03 | `backend/libs/identity/src/services/consent.service.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-07 | AC-US-CUS01-002-11 | TC-CUS01-002-S06 | `backend/libs/identity/src/services/notice-text-cleaner.service.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-08 | - | - | `backend/libs/identity/src/policies/consent-choice.policy.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-09 | - | - | `backend/libs/identity/src/models/consent-notice.model.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-10 | - | - | `backend/libs/identity/src/models/consent-record.model.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-11 | - | - | `backend/libs/identity/src/repositories/consent-notice/contract.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-12 | - | - | `backend/libs/identity/src/repositories/consent-record/contract.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-13 | - | - | `backend/libs/identity/src/errors/notice-not-found.exception.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-14 | - | - | `backend/migrations/YYYYMMDDHHmm_create_consent_tables.ts` | section 6, slice 2 |
| ST-CUS01-002-BE-15 | - | - | `backend/seeds/consent-notice.sample.ts` | section 6, slice 2 |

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
| TBD-CUS01-01/TBD-CUS01-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
