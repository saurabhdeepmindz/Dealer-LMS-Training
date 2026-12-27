# Sub-tasks · US-CUS01-006 Platform saves the customer's language

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-006** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-006 Platform saves the customer's language |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 6; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 1 (0 security) |
| Contracts | API-AUTH-10 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-006-01 | AC-CUS-01-04 | Given a signed-in customer, when the language is changed, then API-AUTH-10 saves it to the profile and the next sign-in returns it. | TC-CUS01-006-J01 | TC-CUS01-006-P01 | ST-CUS01-006-BE-01, ST-CUS01-006-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-10 | TC-CUS01-006-C10 | ST-CUS01-006-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS01-006-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-006-BE-03 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS01-006-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-006-BE-01, ST-CUS01-006-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS01-006-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| Customer | ST-CUS01-003-BE-10 | ST-CUS01-006-BE-04 |
| CustomerRepository | ST-CUS01-003-BE-12 | ST-CUS01-006-BE-04 |

## 4. Work order (test first)

Start with card ST-CUS01-006-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-006-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-006-BE-05 | supporting unit test | ProfileNotFoundException: (404 standard error) |
| 2 | ST-CUS01-006-BE-04 | TC-CUS01-006-J01 | CustomerProfileService: saveLanguage |
| 3 | ST-CUS01-006-BE-02 | supporting unit test | ProfileLanguageDto: fields |
| 4 | ST-CUS01-006-BE-03 | supporting unit test | ProfileLanguageTransformer: toResponse |
| 5 | ST-CUS01-006-BE-01 | TC-CUS01-006-P01, TC-CUS01-006-C10 | ProfileController: saveLanguage |

## 5. The sub-tasks

### ST-CUS01-006-BE-01 ProfileController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/identity/profile.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/profile.controller.spec.ts`. |
| Classes and methods | ProfileController: saveLanguage |
| What to do | `saveLanguage`:<br>1. Signed-in route (RouteGuard, global); IdempotencyInterceptor.<br>2. ProfileLanguageDto: en or hi.<br>3. CustomerProfileService.saveLanguage.<br>4. Return the language saved.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ProfileLanguageDto (ST-CUS01-006-BE-02); CustomerProfileService.saveLanguage (ST-CUS01-006-BE-04); ProfileLanguageTransformer (ST-CUS01-006-BE-03) |
| Test first | Cases TC-CUS01-006-C10, TC-CUS01-006-P01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/profile.controller.ts` |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-006-C10, TC-CUS01-006-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-006-BE-02 ProfileLanguageDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/profile-language.dto.spec.ts`. |
| Classes and methods | ProfileLanguageDto: fields |
| What to do | 1. The fields of API-AUTH-10 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field language : en / hi : required yes : The choice made on the screen<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS01-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-006-BE-03 ProfileLanguageTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/profile-language.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/profile-language.transformer.spec.ts`. |
| Classes and methods | ProfileLanguageTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{language}}<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/profile-language.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-006-BE-04 CustomerProfileService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/services/customer-profile.service.ts` (new). Test file: `backend/libs/identity/src/services/customer-profile.service.spec.ts`. |
| Classes and methods | CustomerProfileService: saveLanguage |
| What to do | `saveLanguage`:<br>1. Customer from the verified token (TenantContext.requireTenant, never a body field).<br>2. CustomerRepository.setLanguage; ProfileNotFoundException if none.<br>3. The next sign-in returns it (slice 5). |
| Depends on | CustomerRepository.setLanguage (ST-CUS01-003-BE-12); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); Customer (ST-CUS01-003-BE-10); ProfileNotFoundException (ST-CUS01-006-BE-05) |
| Test first | Cases TC-CUS01-006-J01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-profile.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-006-J01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-006-BE-05 ProfileNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/profile-not-found.exception.ts` (new). Test file: `backend/libs/identity/src/errors/profile-not-found.exception.spec.ts`. |
| Classes and methods | ProfileNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-006. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/profile-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-006-BE-01 | AC-US-CUS01-006-01 | TC-CUS01-006-P01, TC-CUS01-006-C10 | `backend/apps/customer-api/src/controllers/identity/profile.controller.ts` | section 6, slice 6 |
| ST-CUS01-006-BE-02 | - | - | `backend/apps/customer-api/src/dtos/identity/profile-language.dto.ts` | section 6, slice 6 |
| ST-CUS01-006-BE-03 | - | - | `backend/apps/customer-api/src/transformer/profile-language.transformer.ts` | section 6, slice 6 |
| ST-CUS01-006-BE-04 | AC-US-CUS01-006-01 | TC-CUS01-006-J01 | `backend/libs/identity/src/services/customer-profile.service.ts` | section 6, slice 6 |
| ST-CUS01-006-BE-05 | - | - | `backend/libs/identity/src/errors/profile-not-found.exception.ts` | section 6, slice 6 |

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
