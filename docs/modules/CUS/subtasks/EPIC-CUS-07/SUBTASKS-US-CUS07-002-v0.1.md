# Sub-tasks · US-CUS07-002 Platform gives the customer's certificate or the not-yet-earned state

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-002 Platform gives the customer's certificate or the not-yet-earned state |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 10 |
| Acceptance criteria | 15 (6 security) |
| Contracts | API-CRT-01 |
| Items decided later (TBD) | TBD-CUS07-01, TBD-CUS07-03, TBD-CUS07-04, TBD-CUS07-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-002-01 | AC-CUS-16-01 | Given a customer who has passed all three stages, when the certificate is read (API-CRT-01), then it holds the tenant's logo and the programme name (default Safety Ready certificate) from tenant settings. | TC-CUS07-002-J01 | TC-CUS07-002-P01 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| {blue}AC-US-CUS07-002-02{/blue} | AC-CUS-16-02 | {blue}Given the certificate is read, when the data is returned, then it holds the name given at registration, the date issued and the dealer.{/blue} | TC-CUS07-002-J02 | TC-CUS07-002-P02 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-03 | AC-CUS-16-03 | Given the certificate is read, when the data is returned, then it holds a unique serial number and the link that the QR code opens on the public check page. | TC-CUS07-002-J03 | TC-CUS07-002-P03 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-04 | AC-CUS-16-07 | Given a customer who has not completed all three stages or has not passed, when the certificate is read, then no certificate is returned and the not-yet-earned state is returned. | TC-CUS07-002-J04 | TC-CUS07-002-P04 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-05 | AC-CUS-19-01 | Given a customer who has not earned the certificate, when the certificate is read, then the not-yet-earned state is returned with what is missing. | TC-CUS07-002-J05 | TC-CUS07-002-P05 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-06 | AC-CUS-19-02 | Given the not-yet-earned state, when it is returned, then the three stages (Awareness, Education, Assessment) are listed, each with its real state from the customer's progress (API-PRG-02 (US-CUS02-004)). | TC-CUS07-002-J06 | TC-CUS07-002-P06 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-07 | AC-CUS-07-X-07 | Given the QR code on the certificate, when it is scanned, then it opens the public check page of the same tenant for that serial number. | TC-CUS07-002-J07 | TC-CUS07-002-P07 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-08 | AC-CUS-07-X-08 | Given the tenant changes the certificate name, wording, logo or design in settings, when a certificate is shown or made later, then the new values are used and an already issued serial number and signed code are unchanged. | TC-CUS07-002-J08 | TC-CUS07-002-P08 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-09 | AC-CUS-07-X-09 | Given a tenant has not set a certificate name, when a certificate is shown, then the name is Safety Ready certificate. | TC-CUS07-002-J09 | TC-CUS07-002-P09 | ST-CUS07-002-BE-01, ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-10 | AC-SEC-CUS-16-01 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID), then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-002-S01 (security) | - | ST-CUS07-002-BE-07, ST-CUS07-002-BE-09 |
| AC-US-CUS07-002-11 | AC-SEC-CUS-16-02 | Given no valid session, when the certificate data (API-CRT-01) is requested, then the server refuses with the standard sign-in error and writes a security-log entry. | TC-CUS07-002-S02 (security) | - | ST-CUS07-002-BE-01, ST-CUS07-002-BE-08 |
| AC-US-CUS07-002-12 | AC-SEC-CUS-16-03 | Given the certificate response, when it is read, then it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. | TC-CUS07-002-S03 (security) | - | ST-CUS07-002-BE-02 |
| AC-US-CUS07-002-13 | AC-SEC-CUS-19-01 | Given a customer who has not earned the certificate, when they call any certificate route with a guessed or made-up certificate ID, then no certificate is returned and none is created. | TC-CUS07-002-S04 (security) | - | ST-CUS07-002-BE-03 |
| AC-US-CUS07-002-14 | AC-SEC-CUS-19-02 | Given a customer sees the not-yet-earned state, when they change the progress or result values in the request, then the server ignores them and uses the stored progress and result. | TC-CUS07-002-S05 (security) | - | ST-CUS07-002-BE-04 |
| AC-US-CUS07-002-15 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-002-S06 (security) | - | ST-CUS07-002-BE-03, ST-CUS07-002-BE-09 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-01 | TC-CUS07-002-C01 | ST-CUS07-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS07-002-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS07-002-BE-01 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS07-002-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS07-002-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS07-002-BE-02 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS07-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateRepository | ST-CUS07-001-BE-06 | ST-CUS07-002-BE-03 |
| CertificatesModule | ST-CUS07-001-BE-16 | ST-CUS07-002-BE-10 |
| CertificateIdParamDto | ST-CUS07-003-BE-02 | ST-CUS07-002-BE-01 |
| ShareTransformer | ST-CUS07-004-BE-02 | ST-CUS07-002-BE-01 |
| ShareService | ST-CUS07-004-BE-03 | ST-CUS07-002-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-002-BE-07 | TC-CUS07-002-S01 | CertificateNotFoundException: toBody |
| 2 | ST-CUS07-002-BE-03 | TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06 | CertificateViewService: current |
| 3 | ST-CUS07-002-BE-04 | TC-CUS07-002-S05 | NotEarnedBuilder: build |
| 4 | ST-CUS07-002-BE-05 | supporting unit test | CertificateDesignReader: read |
| 5 | ST-CUS07-002-BE-06 | supporting unit test | CheckLinkService: build |
| 6 | ST-CUS07-002-BE-10 | supporting unit test | CustomerApiModule: imports |
| 7 | ST-CUS07-002-BE-02 | TC-CUS07-002-S03 | CertificateTransformer: toView |
| 8 | ST-CUS07-002-BE-01 | TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02, TC-CUS07-002-C01 | CertificateController: current |
| 9 | ST-CUS07-002-BE-08 | TC-CUS07-002-S02 | CertificateRbacEntries: register |
| 10 | ST-CUS07-002-BE-09 | TC-CUS07-002-S01, TC-CUS07-002-S06 | CertificateTenancyEntries: register |

## 5. The sub-tasks

### ST-CUS07-002-BE-01 CertificateController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts`. |
| Classes and methods | CertificateController: current |
| What to do | **Call SessionGuard** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>`share`:<br>1. IdempotencyInterceptor (control: same key, same answer, nothing new) and RateLimitGuard with 30 a minute for a customer (control).<br>2. CertificateIdParamDto.<br>3. ShareService.build.<br>4. ShareTransformer.toView.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); CertificateViewService.current (ST-CUS07-002-BE-03); CertificateTransformer.toView (ST-CUS07-002-BE-02); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); CertificateIdParamDto (ST-CUS07-003-BE-02); ShareService.build (ST-CUS07-004-BE-03); ShareTransformer.toView (ST-CUS07-004-BE-02) |
| Test first | Cases TC-CUS07-002-C01, TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-16-01; AC-SEC-CUS-16-02 · No valid session - when the certificate data (API-CRT-01) is requested : the server refuses with the standard sign-in error and writes a security-log entry.; Also proved here, built in another card: AC-SEC-CUS-16-01 A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID) : no certificate data is returned ... (built in ST-CUS07-001-BE-06, Reuse BaseModel (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-C01, TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02). The security test TC-CUS07-002-S02 of AC-SEC-CUS-16-02 passes, and `@owasp A01 AC-SEC-CUS-16-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-02 CertificateTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/certificate/certificate.transformer.spec.ts`. |
| Classes and methods | CertificateTransformer: toView |
| What to do | **Call ResponseMapper** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>**Call NoStoreInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>`toView`: control ResponseMapper.map with the named shape (state, certificate fields, missing steps); the shape has no mobile number. dealerName is for the certificate and PDF only. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS07-002-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-16-03 · The certificate response - when it is read : it holds the customer's name and certificate data but never the mobile number, and it is sent with the no-store setting. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-S03). The security test TC-CUS07-002-S03 of AC-SEC-CUS-16-03 passes, and `@owasp A02 AC-SEC-CUS-16-03` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-03 CertificateViewService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/certificate-view.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-view.service.spec.ts`. |
| Classes and methods | CertificateViewService: current |
| What to do | **Call TenantContext** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>**New control A04, built here:** A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created..<br>`current`:<br>1. CertificateRepository.findCurrent through BaseModel.forTenant and the session's customer (control: a certificate of another tenant or customer is never returned).<br>2. Found: add the tenant's wording, logo and design through CertificateDesignReader.read, the customer's name and language, and CheckLinkService.build.<br>3. Not found: NotEarnedBuilder.build; no certificate is created and no id the caller sends is read (control). |
| Depends on | CertificateRepository.findCurrent (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CheckLinkService.build (ST-CUS07-002-BE-06); NotEarnedBuilder.build (ST-CUS07-002-BE-04); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Cases TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-view.service.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-07-X-06; AC-SEC-CUS-19-01 · A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned.; A customer who has not earned the certificate - when they call any certificate route with a guessed or made-up certificate ID : no certificate is returned and none is created. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06). The security test TC-CUS07-002-S04 of AC-SEC-CUS-19-01 passes, and `@owasp A04 AC-SEC-CUS-19-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-002-S06 of AC-SEC-CUS-07-X-06 passes, and `@owasp A01 AC-SEC-CUS-07-X-06` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-04 NotEarnedBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/not-earned-builder.service.ts` (new). Test file: `backend/libs/certificates/src/services/not-earned-builder.service.spec.ts`. |
| Classes and methods | NotEarnedBuilder: build |
| What to do | **New control A04, built here:** A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result..<br>`build`: control Read the stored stage completion (StageCompletionReaderPort.openStages) and the stored quiz status (AttemptSummaryService.summarise); ignore any progress or result value in the request. Return the three steps and what is still open. |
| Depends on | StageCompletionReaderPort.openStages (owner epic or framework; use the stand-in port until it exists); AttemptSummaryService.summarise (owner epic or framework; use the stand-in port until it exists) |
| Test first | Cases TC-CUS07-002-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/not-earned-builder.service.ts` |
| OWASP | A04 · AC-SEC-CUS-19-02 · A customer sees the not-yet-earned state - when they change the progress or result values in the request : the server ignores them and uses the stored progress and result. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-S05). The security test TC-CUS07-002-S05 of AC-SEC-CUS-19-02 passes, and `@owasp A04 AC-SEC-CUS-19-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-05 CertificateDesignReader

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/services/certificate-design-reader.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-design-reader.service.spec.ts`. |
| Classes and methods | CertificateDesignReader: read |
| What to do | `read`:<br>1. Read through TenantSettingsReader; with no values set return the placeholder wording and layout until the tenant approves its design (P-9, TBD-CUS07-04).<br>2. Return plain text and a logo reference only; markup is made safe where it is printed. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-design-reader.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-06 CheckLinkService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/services/check-link.service.ts` (new). Test file: `backend/libs/certificates/src/services/check-link.service.spec.ts`. |
| Classes and methods | CheckLinkService: build |
| What to do | `build`:<br>1. Take the tenant's public address and the serial; add the signed code only if the owner decides so (P-2); return one address.<br>2. The same link is used for the QR code, the share text and the PDF (ST-CUS07-002-BE-06). |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-link.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-07 CertificateNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/errors/certificate-not-found.exception.ts` (new). Test file: `backend/libs/certificates/src/errors/certificate-not-found.exception.spec.ts`. |
| Classes and methods | CertificateNotFoundException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-002-S01. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-S01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-08 CertificateRbacEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/rbac/certificate.rbac.ts` (new). Test file: `backend/tests/rbac/certificate.rbac.spec.ts`. |
| Classes and methods | CertificateRbacEntries: register |
| What to do | `register`:<br>1. Add API-CRT-01 to 03 with the certificate permission: allowed for the Customer role, refused for other roles and for no session; API-PUB-01 is listed as public.<br>2. Each refusal gives the standard error and a security-log entry. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-002-S02. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/rbac/certificate.rbac.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-09 CertificateTenancyEntries

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/tests/tenancy/certificate.tenancy.ts` (new). Test file: `backend/tests/tenancy/certificate.tenancy.spec.ts`. |
| Classes and methods | CertificateTenancyEntries: register |
| What to do | `register`: Add certificate, certificate_file and serial_counter: a caller of tenant B reads nothing of tenant A; a customer cannot read another customer's certificate; the public check of tenant A never answers for a serial of tenant B. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-002-S01, TC-CUS07-002-S06. This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/tenancy/certificate.tenancy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-002-S01, TC-CUS07-002-S06). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-002-BE-10 CustomerApiModule

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/module.ts` (extend). Test file: `backend/apps/customer-api/src/module.spec.ts`. |
| Classes and methods | CustomerApiModule: imports |
| What to do | `imports`:<br>1. Import CertificatesModule so that CertificateController (API-CRT-01 to 03) and the public check controller can use the services.<br>2. Bind CertificateIssuerPort for EPIC-CUS-06 and CertificateStorePort for EPIC-TEN-03 to the classes of this epic; in tests bind stand-ins. |
| Depends on | CertificatesModule (ST-CUS07-001-BE-16); CertificateController (ST-CUS07-002-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-CUS07-002. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/module.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-002-BE-01 | AC-US-CUS07-002-01, {blue}AC-US-CUS07-002-02, AC-US-CUS07-002-03, AC-US-CUS07-002-04, AC-US-CUS07-002-05, AC-US-CUS07-002-06, AC-US-CUS07-002-07, AC-US-CUS07-002-08, AC-US-CUS07-002-09, AC-US-CUS07-002-11 | TC-CUS07-002-P01, TC-CUS07-002-P02, TC-CUS07-002-P03, TC-CUS07-002-P04, TC-CUS07-002-P05, TC-CUS07-002-P06, TC-CUS07-002-P07, TC-CUS07-002-P08, TC-CUS07-002-P09, TC-CUS07-002-S02, TC-CUS07-002-C01 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-02 | AC-US-CUS07-002-12 | TC-CUS07-002-S03 | `backend/apps/customer-api/src/transformer/certificate/certificate.transformer.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-03 | AC-US-CUS07-002-01, {blue}AC-US-CUS07-002-02, AC-US-CUS07-002-03, AC-US-CUS07-002-04, AC-US-CUS07-002-05, AC-US-CUS07-002-06, AC-US-CUS07-002-07, AC-US-CUS07-002-08, AC-US-CUS07-002-09, AC-US-CUS07-002-13, AC-US-CUS07-002-15 | TC-CUS07-002-J01, TC-CUS07-002-J02, TC-CUS07-002-J03, TC-CUS07-002-J04, TC-CUS07-002-J05, TC-CUS07-002-J06, TC-CUS07-002-J07, TC-CUS07-002-J08, TC-CUS07-002-J09, TC-CUS07-002-S04, TC-CUS07-002-S06 | `backend/libs/certificates/src/services/certificate-view.service.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-04 | AC-US-CUS07-002-14 | TC-CUS07-002-S05 | `backend/libs/certificates/src/services/not-earned-builder.service.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-05 | - | - | `backend/libs/certificates/src/services/certificate-design-reader.service.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-06 | - | - | `backend/libs/certificates/src/services/check-link.service.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-07 | AC-US-CUS07-002-10 | TC-CUS07-002-S01 | `backend/libs/certificates/src/errors/certificate-not-found.exception.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-08 | AC-US-CUS07-002-11 | TC-CUS07-002-S02 | `backend/tests/rbac/certificate.rbac.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-09 | AC-US-CUS07-002-10, AC-US-CUS07-002-15 | TC-CUS07-002-S01, TC-CUS07-002-S06 | `backend/tests/tenancy/certificate.tenancy.ts` | section 6, slice 2 |
| ST-CUS07-002-BE-10 | - | - | `backend/apps/customer-api/src/module.ts` | section 6, slice 2 |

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
| TBD-CUS07-01/TBD-CUS07-03/TBD-CUS07-04/TBD-CUS07-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
