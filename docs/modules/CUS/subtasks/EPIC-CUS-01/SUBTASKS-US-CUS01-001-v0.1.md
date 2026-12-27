# Sub-tasks · US-CUS01-001 Platform opens the welcome entry from a dealer QR code

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS01-001** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS01-001 Platform opens the welcome entry from a dealer QR code |
| Epic | EPIC-CUS-01 (Welcome, registration, consent and code sign-in) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-01-registration-signin-v0.1.md, slice 1; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 14 |
| Acceptance criteria | 6 (3 security) |
| Contracts | API-AUTH-01, API-AUTH-06, API-AUTH-09 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS01-001-01 | AC-CUS-01-01 | Given a valid QR link, when API-AUTH-09 is called, then it returns the tenant logo, programme name, assistant name and label, the languages and the dealer name. | TC-CUS01-001-J01 | TC-CUS01-001-P01 | ST-CUS01-001-BE-01, ST-CUS01-001-BE-04 |
| AC-US-CUS01-001-02 | AC-CUS-01-05 | Given a kiosk call with a QR code of an active dealer, when the entry is resolved, then the dealer name is returned and the kiosk is registered against that dealer. | TC-CUS01-001-J02 | TC-CUS01-001-P02 | ST-CUS01-001-BE-01, ST-CUS01-001-BE-04 |
| AC-US-CUS01-001-03 | AC-CUS-01-06 | Given a token that is missing, altered or of a deactivated dealer, when the entry is called, then the answer is 404 or the state DEALER_INACTIVE and no registration can start. | TC-CUS01-001-J03 | TC-CUS01-001-P03 | ST-CUS01-001-BE-01, ST-CUS01-001-BE-04 |
| AC-US-CUS01-001-04 | AC-SEC-CUS-01-01 | Given the entry is requested without any session, when API-AUTH-09 is called, then it is served because it is on the written public-route list, and no other customer route opens without a valid token. | TC-CUS01-001-S01 (security) | - | ST-CUS01-001-BE-01 |
| AC-US-CUS01-001-05 | AC-SEC-CUS-01-02 | Given a dealer token that was changed by hand, when the entry is requested, then no tenant or dealer data is returned and the answer is the standard error. | TC-CUS01-001-S02 (security) | - | ST-CUS01-001-BE-04 |
| AC-US-CUS01-001-06 | AC-SEC-CUS-01-03 | Given a dealer token or language value with script text or line breaks, when the entry is requested, then it is treated as plain text and nothing runs or is added to a header. | TC-CUS01-001-S03 (security) | - | ST-CUS01-001-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-AUTH-09 | TC-CUS01-001-C09 | ST-CUS01-001-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS01-001-BE-05 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-CUS01-001-BE-04 |
| PublicRouteList | ST-PLT01-001-BE-02 | ST-CUS01-001-BE-01, ST-CUS01-001-BE-14 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS01-001-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS01-001-BE-03 |
| SafeHeaderValue | ST-PLT01-002-BE-03 | ST-CUS01-001-BE-04 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS01-001-BE-05 |
| SecurityHeadersInterceptor | ST-PLT01-003-BE-02 | ST-CUS01-001-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS01-001-BE-01, ST-CUS01-001-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS01-001-BE-05 |
| TenantContextInterceptor | ST-PLT01-001-BE-08 | ST-CUS01-001-BE-05 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RegistrationHandle | ST-CUS01-003-BE-05 | ST-CUS01-001-BE-05 |

## 4. Work order (test first)

Start with card ST-CUS01-001-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS01-001-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS01-001-BE-14 | supporting unit test | PublicRoutes: add |
| 2 | ST-CUS01-001-BE-12 | supporting unit test | EntryNotFoundException: (404 standard error) |
| 3 | ST-CUS01-001-BE-13 | supporting unit test | InvalidDealerTokenException: (403 standard error) |
| 4 | ST-CUS01-001-BE-06 | supporting unit test | DealerTokenPort: verify |
| 5 | ST-CUS01-001-BE-08 | supporting unit test | KioskRegistrationPort: registerOnce |
| 6 | ST-CUS01-001-BE-10 | supporting unit test | TenantSettingsPort: lookFor, sessionTimes, retentionDays |
| 7 | ST-CUS01-001-BE-07 | supporting unit test | InMemoryDealerTokenVerifier: verify, seed |
| 8 | ST-CUS01-001-BE-09 | supporting unit test | InMemoryKioskRegistration: registerOnce, seed |
| 9 | ST-CUS01-001-BE-11 | supporting unit test | InMemoryTenantSettings: lookFor, sessionTimes, retentionDays, seed |
| 10 | ST-CUS01-001-BE-04 | TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02 | EntryResolver: resolve |
| 11 | ST-CUS01-001-BE-05 | supporting unit test | PublicTenantResolver: resolve, fromDealerToken, fromRegistrationHandle |
| 12 | ST-CUS01-001-BE-02 | TC-CUS01-001-S03 | EntryQueryDto: fields |
| 13 | ST-CUS01-001-BE-03 | supporting unit test | EntryTransformer: toResponse |
| 14 | ST-CUS01-001-BE-01 | TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01, TC-CUS01-001-C09 | EntryController: resolve |

## 5. The sub-tasks

### ST-CUS01-001-BE-01 EntryController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/identity/entry.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/identity/entry.controller.spec.ts`. |
| Classes and methods | EntryController: resolve |
| What to do | **Call PublicRouteList.isPublic** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02) for control A01; do not rebuild it.<br>`resolve`:<br>1. Read the query through EntryQueryDto (StrictValidationPipe: dealerToken plain characters only, language en or hi).<br>2. The route is on the public list (PublicRoutes, lines added in this slice); RateLimitGuard applies the limit for the address.<br>3. Call EntryResolver.resolve.<br>4. Answer through EntryTransformer; the header set is added by SecurityHeadersInterceptor.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); EntryResolver.resolve (ST-CUS01-001-BE-04); EntryQueryDto (ST-CUS01-001-BE-02); PublicRoutes (ST-CUS01-001-BE-14); EntryTransformer (ST-CUS01-001-BE-03); SecurityHeadersInterceptor (LLD-EPIC-PLT-01, ST-PLT01-003-BE-02) |
| Test first | Cases TC-CUS01-001-C09, TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/controllers/identity/entry.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-01-01 · The welcome entry is served without a session because it is on the written public-route list; no other customer route opens without a valid token |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-001-C09, TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01). The security test TC-CUS01-001-S01 of AC-SEC-CUS-01-01 passes, and `@owasp A01 AC-SEC-CUS-01-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-02 EntryQueryDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/identity/entry-query.dto.spec.ts`. |
| Classes and methods | EntryQueryDto: fields |
| What to do | **Call StrictValidationPipe.transform** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call SafeHeaderValue.clean** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03) for control A03; do not rebuild it.<br>1. The fields of API-AUTH-09 (name, type, required, rule):<br>2. field dealerToken (query) : string : required yes : The signed value from the QR address<br>3. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-CUS01-001-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-01-03 · Script text or line breaks in the dealer token or language are plain text and never reach a header |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-001-S03). The security test TC-CUS01-001-S03 of AC-SEC-CUS-01-03 passes, and `@owasp A03 AC-SEC-CUS-01-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-03 EntryTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/entry.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/entry.transformer.spec.ts`. |
| Classes and methods | EntryTransformer: toResponse |
| What to do | `toResponse`:<br>1. Return only what the contract answers: 200 {data:{state: ACTIVE / DEALER_INACTIVE, tenant:{programmeName, logo, assistantName, assistantLabel, languages}, dealer:{name}}} (suggested shape); kiosk is registered against the dealer when the call comes from a kiosk<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/entry.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-04 EntryResolver

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/entry-resolver.service.ts` (new). Test file: `backend/libs/identity/src/services/entry-resolver.service.spec.ts`. |
| Classes and methods | EntryResolver: resolve |
| What to do | **Call HmacSigner.verify** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) for control A01; do not rebuild it.<br>`resolve`:<br>1. Clean token and language with SafeHeaderValue.clean (no line break reaches a header or log).<br>2. DealerTokenPort.verify; on a bad, changed or unknown token throw EntryNotFoundException (404, no tenant or dealer data).<br>3. TenantSettingsPort.lookFor for the look and languages.<br>4. If the dealer is deactivated return the state DEALER_INACTIVE (no registration can start from this link).<br>5. If the caller is a kiosk, KioskRegistrationPort.registerOnce (one record for a repeat).<br>6. Return look, dealer name, state. |
| Depends on | DealerTokenPort.verify (ST-CUS01-001-BE-06); TenantSettingsPort.lookFor (ST-CUS01-001-BE-10); KioskRegistrationPort.registerOnce (ST-CUS01-001-BE-08); SafeHeaderValue.clean (LLD-EPIC-PLT-01, ST-PLT01-002-BE-03); HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); EntryNotFoundException (ST-CUS01-001-BE-12) |
| Test first | Cases TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/entry-resolver.service.ts` |
| OWASP | A01 · AC-SEC-CUS-01-02 · A dealer token changed by hand gives no tenant or dealer data and the standard error |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02). The security test TC-CUS01-001-S02 of AC-SEC-CUS-01-02 passes, and `@owasp A01 AC-SEC-CUS-01-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-05 PublicTenantResolver

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/identity/src/services/public-tenant-resolver.service.ts` (new). Test file: `backend/libs/identity/src/services/public-tenant-resolver.service.spec.ts`. |
| Classes and methods | PublicTenantResolver: resolve, fromDealerToken, fromRegistrationHandle |
| What to do | `resolve`:<br>1. Read the source named for the route in PublicRoutes.<br>2. fromDealerToken: DealerTokenPort.verify, return tenant and dealer.<br>3. fromRegistrationHandle: RegistrationHandle.open (signature check), return tenant.<br>4. Anything missing or of another tenant: InvalidDealerTokenException; write AuditWriter.recordRefusal and SecurityEventEmitter.emit.<br>5. The platform TenantContextInterceptor then runs the request in that tenant.<br>`fromDealerToken`:<br>1. DealerTokenPort.verify(token): on success return tenant and dealer (and the kiosk id when present).<br>2. A token that is missing, changed or of another tenant throws InvalidDealerTokenException; no data is returned.<br>`fromRegistrationHandle`:<br>1. RegistrationHandle.open(handle): check the signature and read the tenant.<br>2. A changed or missing handle throws InvalidDealerTokenException; AuditWriter.recordRefusal is written by resolve. |
| Depends on | DealerTokenPort.verify (ST-CUS01-001-BE-06); RegistrationHandle.open (ST-CUS01-003-BE-05); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); PublicRoutes (ST-CUS01-001-BE-14); InvalidDealerTokenException (ST-CUS01-001-BE-13); TenantContextInterceptor (LLD-EPIC-PLT-01, ST-PLT01-001-BE-08) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/public-tenant-resolver.service.ts` |
| Branch table | Every answer class has its own case: 401 (hand to the session-ended handler), 403, 404, 422, 429, 5xx, network error and a late answer; each case is a supporting test that carries US-CUS01-001. |
| Prevention checks | not applicable: Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-06 DealerTokenPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/ports/dealer-token.port.ts` (new). Test file: `backend/libs/identity/src/ports/dealer-token.port.spec.ts`. |
| Classes and methods | DealerTokenPort: verify |
| What to do | Contract of verify: input, answer and refusals as in the register of LLD section 3 (Implemented once by the dealer QR class of EPIC-TEN-02; returns tenant, dealer, kiosk id when present, or refuses.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-07 InMemoryDealerTokenVerifier

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/ports/dealer-token.fakes.ts` (new). Test file: `backend/libs/identity/src/ports/dealer-token.fakes.spec.ts`. |
| Classes and methods | InMemoryDealerTokenVerifier: verify, seed |
| What to do | `verify`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-08 KioskRegistrationPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/ports/kiosk-registration.port.ts` (new). Test file: `backend/libs/identity/src/ports/kiosk-registration.port.spec.ts`. |
| Classes and methods | KioskRegistrationPort: registerOnce |
| What to do | Contract of registerOnce: input, answer and refusals as in the register of LLD section 3 (Implemented by KioskRegistration of EPIC-TEN-02.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/kiosk-registration.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-09 InMemoryKioskRegistration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/ports/kiosk-registration.fakes.ts` (new). Test file: `backend/libs/identity/src/ports/kiosk-registration.fakes.spec.ts`. |
| Classes and methods | InMemoryKioskRegistration: registerOnce, seed |
| What to do | `registerOnce`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/kiosk-registration.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-10 TenantSettingsPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/ports/tenant-settings.port.ts` (new). Test file: `backend/libs/identity/src/ports/tenant-settings.port.spec.ts`. |
| Classes and methods | TenantSettingsPort: lookFor, sessionTimes, retentionDays |
| What to do | Contract of lookFor: input, answer and refusals as in the register of LLD section 3 (Read the tenant look (logo, programme name, assistant name and label, languages), the idle and notice times, the retention period. Implemented by the settings service of EPIC-TEN-01.).<br>`lookFor`: Contract of sessionTimes: input, answer and refusals as in the register of LLD section 3 (Read the tenant look (logo, programme name, assistant name and label, languages), the idle and notice times, the retention period. Implemented by the settings service of EPIC-TEN-01.).<br>`sessionTimes`: Contract of retentionDays: input, answer and refusals as in the register of LLD section 3 (Read the tenant look (logo, programme name, assistant name and label, languages), the idle and notice times, the retention period. Implemented by the settings service of EPIC-TEN-01.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/tenant-settings.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-11 InMemoryTenantSettings

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/identity/src/ports/tenant-settings.fakes.ts` (new). Test file: `backend/libs/identity/src/ports/tenant-settings.fakes.spec.ts`. |
| Classes and methods | InMemoryTenantSettings: lookFor, sessionTimes, retentionDays, seed |
| What to do | `lookFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`sessionTimes`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`retentionDays`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/tenant-settings.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-12 EntryNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/entry-not-found.exception.ts` (new). Test file: `backend/libs/identity/src/errors/entry-not-found.exception.spec.ts`. |
| Classes and methods | EntryNotFoundException: (404 standard error) |
| What to do | 1. LLD says: (404 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/entry-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-13 InvalidDealerTokenException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/identity/src/errors/invalid-dealer-token.exception.ts` (new). Test file: `backend/libs/identity/src/errors/invalid-dealer-token.exception.spec.ts`. |
| Classes and methods | InvalidDealerTokenException: (403 standard error) |
| What to do | 1. LLD says: (403 standard error)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/invalid-dealer-token.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS01-001-BE-14 PublicRoutes

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/public-routes.ts` (extend). Test file: `backend/config/public-routes.spec.ts`. |
| Classes and methods | PublicRoutes: add |
| What to do | `add`:<br>1. Add API-AUTH-09 (entry) and API-AUTH-08 (consent notice) as public routes, GET.<br>2. Add API-AUTH-01 (register), API-AUTH-02 (request code) and API-AUTH-03 (verify code), POST, as public routes.<br>3. Give each route its tenantFrom value: dealerToken for 09 and 01, registration for 02 and 03 (open point P-7); (suggested) dealerToken for 08.<br>4. Every other customer route stays closed without a valid token; PublicRouteList.isPublic reads this list only. |
| Depends on | PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02) |
| Test first | Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. No case id of its own: it carries US-CUS01-001. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/config/public-routes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS01-001-BE-01 | AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-04 | TC-CUS01-001-P01, TC-CUS01-001-P02, TC-CUS01-001-P03, TC-CUS01-001-S01, TC-CUS01-001-C09 | `backend/apps/customer-api/src/controllers/identity/entry.controller.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-02 | AC-US-CUS01-001-06 | TC-CUS01-001-S03 | `backend/apps/customer-api/src/dtos/identity/entry-query.dto.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-03 | - | - | `backend/apps/customer-api/src/transformer/entry.transformer.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-04 | AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-05 | TC-CUS01-001-J01, TC-CUS01-001-J02, TC-CUS01-001-J03, TC-CUS01-001-S02 | `backend/libs/identity/src/services/entry-resolver.service.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-05 | - | - | `backend/libs/identity/src/services/public-tenant-resolver.service.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-06 | - | - | `backend/libs/identity/src/ports/dealer-token.port.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-07 | - | - | `backend/libs/identity/src/ports/dealer-token.fakes.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-08 | - | - | `backend/libs/identity/src/ports/kiosk-registration.port.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-09 | - | - | `backend/libs/identity/src/ports/kiosk-registration.fakes.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-10 | - | - | `backend/libs/identity/src/ports/tenant-settings.port.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-11 | - | - | `backend/libs/identity/src/ports/tenant-settings.fakes.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-12 | - | - | `backend/libs/identity/src/errors/entry-not-found.exception.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-13 | - | - | `backend/libs/identity/src/errors/invalid-dealer-token.exception.ts` | section 6, slice 1 |
| ST-CUS01-001-BE-14 | - | - | `backend/config/public-routes.ts` | section 6, slice 1 |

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
| P-1 | Which service holds the device kind (kiosk or phone) at sign-in? The contract has no input for it. | {blue}The signed dealer token of a kiosk carries a kiosk id; DealerTokenPort.verify returns it; the registration stores device_kind; the session takes it (feeds deviceKind of API-AUTH-06). Owner: EPIC-TEN-02 and EPIC-CUS-02{/blue} | open |
| P-3 | TextMessagePort, TenantSettingsPort, DealerTokenPort, KioskRegistrationPort are written here as stand-ins | {blue}Accept; the owner epics implement them and may move the port file with the same methods{/blue} | open |
| P-7 | PublicRoutes (LLD-EPIC-PLT-01) needs a field tenantFrom (dealerToken, registration, host, code, keyId) and TenantContextInterceptor must call PublicTenantResolver for the first two and TenantResolverPort (LLD-EPIC-PLT-02) for the rest | {blue}Accept; five lines added by slice 1; change to the platform interceptor for the owner to confirm{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-01-registration-signin-v0.1.md, the story and the pseudo-code. |
