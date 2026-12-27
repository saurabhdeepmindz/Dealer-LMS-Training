# Sub-tasks · US-CUS07-005 Anyone can check a certificate on a public page and learn only the minimum

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-005** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-005 Anyone can check a certificate on a public page and learn only the minimum |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 5; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 7 |
| Acceptance criteria | 16 (10 security) |
| Contracts | API-PUB-01 |
| Items decided later (TBD) | TBD-CUS07-01, TBD-CUS07-02, TBD-CUS07-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-005-01 | AC-CUS-24-03 | Given a serial number of an issued certificate with a correct signed code, when it is checked, then the answer says the certificate is genuine and holds the tenant, the holder as first name and last initial, the issue date and the serial number. | TC-CUS07-005-J01 | TC-CUS07-005-P01 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-02 | AC-CUS-24-04 | Given a serial number that does not exist, when it is checked, then the answer says Not found. | TC-CUS07-005-J02 | TC-CUS07-005-P02 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-03 | AC-CUS-24-05 | Given a certificate whose signed code was altered or forged, when it is checked, then the answer is the same Not found as for an unknown serial number. | TC-CUS07-005-J03 | TC-CUS07-005-P03 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-04 | AC-CUS-24-06 | Given a result is returned, when anyone reads it, then the customer's mobile number and the dealer are never in it. | TC-CUS07-005-J04 | TC-CUS07-005-P04 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-05 | AC-CUS-07-X-05 | Given a signed code is created, when it is checked later with no change, then the check succeeds; given any character of the code or of the data it covers was changed, then the check fails. | TC-CUS07-005-J05 | TC-CUS07-005-P05 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-06 | AC-CUS-07-X-07 | Given the QR code on the certificate, when it is scanned, then it opens the public check page of the same tenant for that serial number. | TC-CUS07-005-J06 | TC-CUS07-005-P06 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-07 | AC-SEC-CUS-24-01 | Given a caller with no session, when the public check (API-PUB-01) is called, then it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written public-route list. | TC-CUS07-005-S01 (security) | - | ST-CUS07-005-BE-02 |
| AC-US-CUS07-005-08 | AC-SEC-CUS-24-02 | Given a genuine certificate, when the public check answers, then the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. | TC-CUS07-005-S02 (security) | - | ST-CUS07-005-BE-04 |
| AC-US-CUS07-005-09 | AC-SEC-CUS-24-03 | Given a serial number whose signed code was changed after signing, when it is checked, then the signature check fails and the page says Not found. | TC-CUS07-005-S03 (security) | - | ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-10 | AC-SEC-CUS-24-04 | Given an unknown serial number and a changed signed code, when each is checked, then the answer text and the response size are the same, so the caller cannot tell which case it was. | TC-CUS07-005-S04 (security) | - | ST-CUS07-005-BE-06 |
| AC-US-CUS07-005-11 | AC-SEC-CUS-24-05 | Given more than 30 checks a minute from one address, when the next check is sent, then it is refused with the standard too-many-requests error. | TC-CUS07-005-S05 (security) | - | ST-CUS07-005-BE-01 |
| AC-US-CUS07-005-12 | AC-SEC-CUS-24-06 | Given a serial field that holds hostile strings, spaces, small letters or a very long text, when it is sent, then it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with nothing saved. | TC-CUS07-005-S06 (security) | - | ST-CUS07-005-BE-03 |
| AC-US-CUS07-005-13 | AC-SEC-CUS-24-07 | Given a failure inside the check (database or signature service), when the request is handled, then the answer is never Genuine; it is the standard failure body and no internal detail. | TC-CUS07-005-S07 (security) | - | ST-CUS07-005-BE-05 |
| AC-US-CUS07-005-14 | AC-SEC-CUS-24-08 | Given serial numbers are issued in order, when someone tries serial numbers one after another, then the rate limit stops them and no response shows more than the minimum data. | TC-CUS07-005-S08 (security) | - | ST-CUS07-005-BE-01, ST-CUS07-005-BE-06 |
| AC-US-CUS07-005-15 | AC-SEC-CUS-24-09 | Given many failed or limited checks, when the stated threshold is passed, then an alert is raised and the checks are in the log without personal data. | TC-CUS07-005-S09 (security) | - | ST-CUS07-005-BE-07 |
| AC-US-CUS07-005-16 | AC-SEC-CUS-24-10 | Given the public page, when any response is read, then the security header set is present and the page is not allowed to be shown inside another site's frame. | TC-CUS07-005-S10 (security) | - | ST-CUS07-005-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| API-PUB-01 | TC-CUS07-005-C01 | ST-CUS07-005-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| CachePort | ST-PLT01-007-BE-05 | ST-CUS07-005-BE-07 |
| DocumentSigner | ST-PLT01-004-BE-07 | ST-CUS07-005-BE-05 |
| FailClosedRunner | ST-PLT01-007-BE-04 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-05 |
| PublicRouteList | ST-PLT01-001-BE-02 | ST-CUS07-005-BE-01, ST-CUS07-005-BE-02 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS07-005-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS07-005-BE-04 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-CUS07-005-BE-07 |
| SecurityHeadersInterceptor | ST-PLT01-003-BE-02 | ST-CUS07-005-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS07-005-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateRepository | ST-CUS07-001-BE-06 | ST-CUS07-005-BE-05 |
| SerialNumberService | ST-CUS07-001-BE-12 | ST-CUS07-005-BE-05 |
| CertificateConfig | ST-CUS07-001-BE-15 | ST-CUS07-005-BE-07 |

## 4. Work order (test first)

Start with card ST-CUS07-005-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-005-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-005-BE-02 | TC-CUS07-005-S01 | PublicRoutes: list |
| 2 | ST-CUS07-005-BE-07 | TC-CUS07-005-S09 | CheckAlertPolicy: note |
| 3 | ST-CUS07-005-BE-05 | TC-CUS07-005-J01, TC-CUS07-005-J02, TC-CUS07-005-J03, TC-CUS07-005-J04, TC-CUS07-005-J05, TC-CUS07-005-J06, TC-CUS07-005-S03, TC-CUS07-005-S07 | CertificateCheckService: check |
| 4 | ST-CUS07-005-BE-06 | TC-CUS07-005-S04, TC-CUS07-005-S08 | CheckAnswerBuilder: genuine, notFound |
| 5 | ST-CUS07-005-BE-03 | TC-CUS07-005-S06 | SerialParamDto: schema |
| 6 | ST-CUS07-005-BE-04 | TC-CUS07-005-S02 | PublicCertificateTransformer: toView |
| 7 | ST-CUS07-005-BE-01 | TC-CUS07-005-P01, TC-CUS07-005-P02, TC-CUS07-005-P03, TC-CUS07-005-P04, TC-CUS07-005-P05, TC-CUS07-005-P06, TC-CUS07-005-S05, TC-CUS07-005-S08, TC-CUS07-005-S10, TC-CUS07-005-C01 | PublicCertificateController: check |

## 5. The sub-tasks

### ST-CUS07-005-BE-01 PublicCertificateController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/public/public-certificate.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/public/public-certificate.controller.spec.ts`. |
| Classes and methods | PublicCertificateController: check |
| What to do | **Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>**Call SecurityHeadersInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-003-BE-02) for control A05; do not rebuild it.<br>`check`:<br>1. The route is on the written public list (PublicRoutes.list; control: every other certificate route stays guarded).<br>2. SecurityHeadersInterceptor adds the header set with the frame ban (control).<br>3. RateLimitGuard 30 a minute for an address (control), keyed by the address.<br>4. SerialParamDto: the serial is upper case and in the fixed form, or the call is refused as plain Not found (control: hostile or long text never reaches a query).<br>5. CertificateCheckService.check inside FailClosedRunner.run.<br>6. PublicCertificateTransformer.toView.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02); SecurityHeadersInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-003-BE-02); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); CertificateCheckService.check (ST-CUS07-005-BE-05); PublicRoutes.list (ST-CUS07-005-BE-02); SerialParamDto (ST-CUS07-005-BE-03); PublicCertificateTransformer.toView (ST-CUS07-005-BE-04) |
| Test first | Cases TC-CUS07-005-C01, TC-CUS07-005-P01, TC-CUS07-005-P02, TC-CUS07-005-P03, TC-CUS07-005-P04, TC-CUS07-005-P05, TC-CUS07-005-P06, TC-CUS07-005-S05, TC-CUS07-005-S08, TC-CUS07-005-S10. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/public/public-certificate.controller.ts` |
| OWASP | A04, A05 · AC-SEC-CUS-24-05; AC-SEC-CUS-24-10 · More than 30 checks a minute from one address - when the next check is sent : it is refused with the standard too-many-requests error.; The public page - when any response is read : the security header set is present and the page is not allowed to be shown inside another site's frame. |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-C01, TC-CUS07-005-P01, TC-CUS07-005-P02, TC-CUS07-005-P03, TC-CUS07-005-P04, TC-CUS07-005-P05, TC-CUS07-005-P06, TC-CUS07-005-S05, TC-CUS07-005-S08, TC-CUS07-005-S10). The security test TC-CUS07-005-S05 of AC-SEC-CUS-24-05 passes, and `@owasp A04 AC-SEC-CUS-24-05` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-005-S10 of AC-SEC-CUS-24-10 passes, and `@owasp A05 AC-SEC-CUS-24-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-02 PublicRoutes

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/config/public-routes.ts` (extend). Test file: `backend/config/public-routes.spec.ts`. |
| Classes and methods | PublicRoutes: list |
| What to do | **Call PublicRouteList** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02) for control A01; do not rebuild it.<br>`list`:<br>1. Add API-PUB-01 (check a certificate by serial), GET, as a public route; the tenant comes from the page address (TenantResolverPort).<br>2. Every other certificate route stays closed without a valid session; PublicRouteList.isPublic reads this list only. |
| Depends on | PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02) |
| Test first | Cases TC-CUS07-005-S01. Unit test: values are read from settings, the defaults hold, a missing or bad value stops the start-up. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/config/public-routes.ts` |
| OWASP | A01 · AC-SEC-CUS-24-01 · A caller with no session - when the public check (API-PUB-01) is called : it answers; and given the same caller with no session, when any other certificate route is called, then it is refused. Only the check is on the written ... |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-S01). The security test TC-CUS07-005-S01 of AC-SEC-CUS-24-01 passes, and `@owasp A01 AC-SEC-CUS-24-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-03 SerialParamDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/dtos/public/serial-param.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/public/serial-param.dto.spec.ts`. |
| Classes and methods | SerialParamDto: schema |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>`schema`:<br>1. Declare serial as text of at most 32 letters, digits and hyphens (suggested; the format is not agreed, P-1, TBD-CUS07-01).<br>2. A value that does not fit is not a validation error for the caller: it gets the same not-found answer as an unknown serial (AC-SEC-CUS-24-04). |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-005-S06. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/public/serial-param.dto.ts` |
| OWASP | A03 · AC-SEC-CUS-24-06 · A serial field that holds hostile strings, spaces, small letters or a very long text - when it is sent : it is refused or treated as plain text, no query changes, and the answer is the same Not found or a format message with ... |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-S06). The security test TC-CUS07-005-S06 of AC-SEC-CUS-24-06 passes, and `@owasp A03 AC-SEC-CUS-24-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-04 PublicCertificateTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/public/public-certificate.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/public/public-certificate.transformer.spec.ts`. |
| Classes and methods | PublicCertificateTransformer: toView |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`toView`:<br>1. Genuine answer: first name and last initial, issue date, issuer, programme and serial; nothing else (ResponseMapper.map with this shape).<br>2. No mobile number, dealer, full name, certificate id or signed code in the answer (AC-SEC-CUS-24-06). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS07-005-S02. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/public/public-certificate.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-24-02 · A genuine certificate - when the public check answers : the body holds only valid, first name and last initial, issue date, issuer and programme; no mobile number, dealer, full name, customer ID or internal certificate ID. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-S02). The security test TC-CUS07-005-S02 of AC-SEC-CUS-24-02 passes, and `@owasp A02 AC-SEC-CUS-24-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-05 CertificateCheckService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/services/certificate-check.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-check.service.spec.ts`. |
| Classes and methods | CertificateCheckService: check |
| What to do | **Call FailClosedRunner** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) for control A04; do not rebuild it.<br>**Call DocumentSigner** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07) for control A08; do not rebuild it.<br>`check`:<br>1. Tenant of the page from TenantResolverPort.<br>2. SerialNumberService.isWellFormed; odd form gives the not-found answer.<br>3. CertificateRepository.findBySerial (parameterised, tenant filter).<br>4. When a signed code is carried, DocumentSigner.verify; a changed code gives the same not-found answer (control).<br>5. Found, valid and ISSUED: CheckAnswerBuilder.genuine(first name, last initial, date, issuer, programme).<br>6. Every other case: CheckAnswerBuilder.notFound, one fixed body, so unknown and changed cannot be told apart (control).<br>7. An internal error (database, signature service) is never Genuine: FailClosedRunner turns it into the standard failure body (control).<br>8. CheckAlertPolicy.note counts failed or limited checks and emits an alert past the threshold; the log line holds no personal data (control). |
| Depends on | TenantResolverPort.fromRequest (owner epic or framework; use the stand-in port until it exists); SerialNumberService.isWellFormed (ST-CUS07-001-BE-12); CertificateRepository.findBySerial (ST-CUS07-001-BE-06); DocumentSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07); CheckAnswerBuilder.genuine (ST-CUS07-005-BE-06); CheckAlertPolicy.note (ST-CUS07-005-BE-07); FailClosedRunner (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04) |
| Test first | Cases TC-CUS07-005-J01, TC-CUS07-005-J02, TC-CUS07-005-J03, TC-CUS07-005-J04, TC-CUS07-005-J05, TC-CUS07-005-J06, TC-CUS07-005-S03, TC-CUS07-005-S07. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-check.service.ts` |
| OWASP | A04, A08 · AC-SEC-CUS-24-03; AC-SEC-CUS-24-07 · A failure inside the check (database or signature service) - when the request is handled : the answer is never Genuine; it is the standard failure body and no internal detail.; A serial number whose signed code was changed after signing - when it is checked : the signature check fails and the page says Not found. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-J01, TC-CUS07-005-J02, TC-CUS07-005-J03, TC-CUS07-005-J04, TC-CUS07-005-J05, TC-CUS07-005-J06, TC-CUS07-005-S03, TC-CUS07-005-S07). The security test TC-CUS07-005-S03 of AC-SEC-CUS-24-03 passes, and `@owasp A08 AC-SEC-CUS-24-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-005-S07 of AC-SEC-CUS-24-07 passes, and `@owasp A04 AC-SEC-CUS-24-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-06 CheckAnswerBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/check-answer.builder.ts` (new). Test file: `backend/libs/certificates/src/services/check-answer.builder.spec.ts`. |
| Classes and methods | CheckAnswerBuilder: genuine, notFound |
| What to do | **New control A04, built here:** Serial numbers are issued in order - when someone tries serial numbers one after another : the rate limit stops them and no response shows more than the minimum data..<br>**New control A07, built here:** An unknown serial number and a changed signed code - when each is checked : the answer text and the response size are the same, so the caller cannot tell which case it was..<br>`genuine`:<br>1. Take first name, last initial, issue date, issuer, programme and serial; return only these through PublicCertificateTransformer.toView.<br>2. The answer has the same fixed shape every time so that it carries nothing more (AC-SEC-CUS-24-08).<br>`notFound`:<br>1. Return one fixed body with the same text and size for an unknown serial, a badly formed one, a revoked one and a changed signed code (AC-SEC-CUS-24-04).<br>2. Never include the serial the caller sent. |
| Depends on | PublicCertificateTransformer.toView (ST-CUS07-005-BE-04) |
| Test first | Cases TC-CUS07-005-S04, TC-CUS07-005-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-answer.builder.ts` |
| OWASP | A04, A07 · AC-SEC-CUS-24-04; AC-SEC-CUS-24-08 · Serial numbers are issued in order - when someone tries serial numbers one after another : the rate limit stops them and no response shows more than the minimum data.; An unknown serial number and a changed signed code - when each is checked : the answer text and the response size are the same, so the caller cannot tell which case it was. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-S04, TC-CUS07-005-S08). The security test TC-CUS07-005-S04 of AC-SEC-CUS-24-04 passes, and `@owasp A07 AC-SEC-CUS-24-04` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-005-S08 of AC-SEC-CUS-24-08 passes, and `@owasp A04 AC-SEC-CUS-24-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-005-BE-07 CheckAlertPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/policies/check-alert.policy.ts` (new). Test file: `backend/libs/certificates/src/policies/check-alert.policy.spec.ts`. |
| Classes and methods | CheckAlertPolicy: note |
| What to do | **Call SecurityEventEmitter** (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01) for control A09; do not rebuild it.<br>`note`: CachePort.incrementWithExpiry on the address and the minute; past the threshold in CertificateConfig call SecurityEventEmitter.emit('certificate.check.abuse') without the serial or the address in clear text beyond what the log rule allows. |
| Depends on | CachePort.incrementWithExpiry (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); CertificateConfig (ST-CUS07-001-BE-15) |
| Test first | Cases TC-CUS07-005-S09. Unit test: each rule at its limit, one below and one above. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/policies/check-alert.policy.ts` |
| OWASP | A09 · AC-SEC-CUS-24-09 · Many failed or limited checks - when the stated threshold is passed : an alert is raised and the checks are in the log without personal data. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-005-S09). The security test TC-CUS07-005-S09 of AC-SEC-CUS-24-09 passes, and `@owasp A09 AC-SEC-CUS-24-09` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-005-BE-01 | AC-US-CUS07-005-01, AC-US-CUS07-005-02, AC-US-CUS07-005-03, AC-US-CUS07-005-04, AC-US-CUS07-005-05, AC-US-CUS07-005-06, AC-US-CUS07-005-11, AC-US-CUS07-005-14, AC-US-CUS07-005-16 | TC-CUS07-005-P01, TC-CUS07-005-P02, TC-CUS07-005-P03, TC-CUS07-005-P04, TC-CUS07-005-P05, TC-CUS07-005-P06, TC-CUS07-005-S05, TC-CUS07-005-S08, TC-CUS07-005-S10, TC-CUS07-005-C01 | `backend/apps/customer-api/src/controllers/public/public-certificate.controller.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-02 | AC-US-CUS07-005-07 | TC-CUS07-005-S01 | `backend/config/public-routes.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-03 | AC-US-CUS07-005-12 | TC-CUS07-005-S06 | `backend/apps/customer-api/src/dtos/public/serial-param.dto.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-04 | AC-US-CUS07-005-08 | TC-CUS07-005-S02 | `backend/apps/customer-api/src/transformer/public/public-certificate.transformer.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-05 | AC-US-CUS07-005-01, AC-US-CUS07-005-02, AC-US-CUS07-005-03, AC-US-CUS07-005-04, AC-US-CUS07-005-05, AC-US-CUS07-005-06, AC-US-CUS07-005-09, AC-US-CUS07-005-13 | TC-CUS07-005-J01, TC-CUS07-005-J02, TC-CUS07-005-J03, TC-CUS07-005-J04, TC-CUS07-005-J05, TC-CUS07-005-J06, TC-CUS07-005-S03, TC-CUS07-005-S07 | `backend/libs/certificates/src/services/certificate-check.service.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-06 | AC-US-CUS07-005-10, AC-US-CUS07-005-14 | TC-CUS07-005-S04, TC-CUS07-005-S08 | `backend/libs/certificates/src/services/check-answer.builder.ts` | section 6, slice 5 |
| ST-CUS07-005-BE-07 | AC-US-CUS07-005-15 | TC-CUS07-005-S09 | `backend/libs/certificates/src/policies/check-alert.policy.ts` | section 6, slice 5 |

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
| TBD-CUS07-01/TBD-CUS07-02/TBD-CUS07-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
