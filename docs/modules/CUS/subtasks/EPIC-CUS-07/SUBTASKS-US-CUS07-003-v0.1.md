# Sub-tasks · US-CUS07-003 Platform gives a signed, time-limited address of the certificate PDF

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-003 Platform gives a signed, time-limited address of the certificate PDF |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 5 |
| Acceptance criteria | 11 (8 security) |
| Contracts | API-CRT-02 |
| Items decided later (TBD) | TBD-CUS07-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-003-01 | AC-CUS-17-03 | Given the PDF is ready, when the customer asks for it (API-CRT-02), then a signed address of the landscape A4 PDF in the customer's language is returned. | TC-CUS07-003-J01 | TC-CUS07-003-P01 | ST-CUS07-003-BE-01, ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-02 | AC-CUS-17-06 | Given the PDF is still being made by the background job, when the customer asks for it, then the answer says it is being prepared, the certificate stays valid and viewable, and the address is returned once the file is ready. | TC-CUS07-003-J02 | TC-CUS07-003-P02 | ST-CUS07-003-BE-01, ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-03 | AC-CUS-17-07 | Given the PDF cannot be made or read, when the customer asks for it, then a clear error is returned and the certificate is unchanged. | TC-CUS07-003-J03 | TC-CUS07-003-P03 | ST-CUS07-003-BE-01, ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-04 | AC-SEC-CUS-16-01 | Given a signed-in customer, when they change the certificate ID in the request to the ID of another customer's certificate, then no certificate data is returned and the standard not-found error is shown. | TC-CUS07-003-S01 (security) | - |  |
| AC-US-CUS07-003-05 | AC-SEC-CUS-17-01 | Given a signed-in customer, when they request the PDF address (API-CRT-02) of a certificate that is not theirs, then no address is returned and the standard not-found error is shown. | TC-CUS07-003-S02 (security) | - | ST-CUS07-003-BE-01, ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-06 | AC-SEC-CUS-17-02 | Given a PDF address was returned, when it is opened after 5 minutes, then it is refused; an address made for one customer does not open another customer's file. | TC-CUS07-003-S03 (security) | - | ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-07 | AC-SEC-CUS-17-03 | Given a stored certificate file whose content was changed, when it is read, then the checksum fails and the file is refused. | TC-CUS07-003-S04 (security) | - | ST-CUS07-003-BE-04, ST-CUS07-003-BE-05 |
| AC-US-CUS07-003-08 | AC-SEC-CUS-17-04 | Given the Download PDF button is tapped twice, when the second request arrives, then no second certificate or second file is made. | TC-CUS07-003-S05 (security) | - |  |
| AC-US-CUS07-003-09 | AC-SEC-CUS-17-05 | Given a download, when it succeeds, then an audit entry with who, what and when is written. | TC-CUS07-003-S06 (security) | - | ST-CUS07-003-BE-04 |
| AC-US-CUS07-003-10 | AC-SEC-CUS-07-X-04 | Given a certificate is issued, shown for download or shared, when it happens, then an audit entry with who, what, when and result is written; the entry holds no mobile number. | TC-CUS07-003-S07 (security) | - |  |
| AC-US-CUS07-003-11 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-003-S08 (security) | - | ST-CUS07-003-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-02 | TC-CUS07-003-C02 | ST-CUS07-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS07-003-BE-04 |
| ChecksumGuard | ST-PLT01-004-BE-05 | ST-CUS07-003-BE-04 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS07-003-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS07-003-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS07-003-BE-03 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS07-003-BE-01 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-CUS07-003-BE-01, ST-CUS07-003-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateRepository | ST-CUS07-001-BE-06 | ST-CUS07-003-BE-04 |
| CertificateFileRepository | ST-CUS07-001-BE-08 | ST-CUS07-003-BE-04 |
| CertificateConfig | ST-CUS07-001-BE-15 | ST-CUS07-003-BE-04 |
| ShareTransformer | ST-CUS07-004-BE-02 | ST-CUS07-003-BE-01 |
| ShareService | ST-CUS07-004-BE-03 | ST-CUS07-003-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-003-BE-05 | TC-CUS07-003-S04 | CertificateFileException: toBody |
| 2 | ST-CUS07-003-BE-04 | TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08 | CertificateDownloadService: addressFor |
| 3 | ST-CUS07-003-BE-02 | supporting unit test | CertificateIdParamDto: schema |
| 4 | ST-CUS07-003-BE-03 | supporting unit test | PdfAddressTransformer: toView |
| 5 | ST-CUS07-003-BE-01 | TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02, TC-CUS07-003-C02 | CertificateController: pdf |

## 5. The sub-tasks

### ST-CUS07-003-BE-01 CertificateController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts`. |
| Classes and methods | CertificateController: pdf |
| What to do | `share`:<br>1. IdempotencyInterceptor (control: same key, same answer, nothing new) and RateLimitGuard with 30 a minute for a customer (control).<br>2. CertificateIdParamDto.<br>3. ShareService.build.<br>4. ShareTransformer.toView.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); CertificateDownloadService.addressFor (ST-CUS07-003-BE-04); IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); CertificateIdParamDto (ST-CUS07-003-BE-02); ShareService.build (ST-CUS07-004-BE-03); ShareTransformer.toView (ST-CUS07-004-BE-02); PdfAddressTransformer (ST-CUS07-003-BE-03) |
| Test first | Cases TC-CUS07-003-C02, TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` |
| OWASP | A01, A04, A09 · AC-SEC-CUS-07-X-04; AC-SEC-CUS-07-X-06; AC-SEC-CUS-16-01; AC-SEC-CUS-17-04 · Also proved here, built in another card: AC-SEC-CUS-16-01 A signed-in customer - when they change the certificate ID in the request to the ID of another customer's certificate (API-CRT-01 uses the signed session, API-CRT-02 and API-CRT-03 take an ID) : no certificate data is returned ... (built in ST-CUS07-001-BE-06, Reuse BaseModel (LLD-EPIC-PLT-01)); AC-SEC-CUS-17-04 The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made. (built in ST-CUS07-011-BE-01, New); AC-SEC-CUS-07-X-04 A certificate is issued, shown for download or shared - when it happens : an audit entry with who, what, when and result is written; the entry holds no mobile number. (built in ST-CUS07-001-BE-13, Reuse AuditWriter (LLD-EPIC-PLT-01)); AC-SEC-CUS-07-X-06 A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. (built in ST-CUS07-002-BE-03, Reuse TenantContext (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-003-C02, TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-003-BE-02 CertificateIdParamDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts` (new). Test file: `backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.spec.ts`. |
| Classes and methods | CertificateIdParamDto: schema |
| What to do | `schema`:<br>1. Declare certificateId as a UUID from the path; every other field or query value is refused by StrictValidationPipe.<br>2. The id is only a lookup key: the service still checks that the certificate is the signed-in customer's own (not found otherwise). |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-CUS07-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-003-BE-03 PdfAddressTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.spec.ts`. |
| Classes and methods | PdfAddressTransformer: toView |
| What to do | `toView`:<br>1. Call ResponseMapper.map with the shape: state (ready or preparing), address, expiresAt (5 minutes after the call, P-10).<br>2. Never add the storage path, the checksum or another customer's data. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS07-003. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-003-BE-04 CertificateDownloadService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/certificates/src/services/certificate-download.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-download.service.spec.ts`. |
| Classes and methods | CertificateDownloadService: addressFor |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call ChecksumGuard** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05) for control A08; do not rebuild it.<br>**Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>**New control A03, built here:** A PDF address was returned - when it is opened after 5 minutes : it is refused; an address made for one customer does not open another customer's file..<br>`addressFor`:<br>1. CertificateRepository.findOwned (control: another customer's id, another tenant's id or a made-up id give the standard not-found error and no address).<br>2. CertificateFileRepository.find; when the state is not READY return PREPARING (no file or job is made here, control: a second tap makes nothing new).<br>3. ChecksumGuard.verify of the stored file; a changed file gives CertificateFileException (control).<br>4. FileAddressPort.addressFor(fileRef, customerId, CertificateConfig.addressSeconds = 300) so the address is valid 5 minutes and made for this customer only (control).<br>5. AuditWriter.record (who, what, when; no mobile number, control).<br>6. Return the address. |
| Depends on | CertificateRepository.findOwned (ST-CUS07-001-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); FileAddressPort.addressFor (owner epic or framework; use the stand-in port until it exists); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); CertificateFileException (ST-CUS07-003-BE-05); CertificateConfig.addressSeconds (ST-CUS07-001-BE-15) |
| Test first | Cases TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-download.service.ts` |
| OWASP | A01, A03, A08, A09 · AC-SEC-CUS-17-01; AC-SEC-CUS-17-02; AC-SEC-CUS-17-03; AC-SEC-CUS-17-05 · A signed-in customer - when they request the PDF address (API-CRT-02) of a certificate that is not theirs : no address is returned and the standard not-found error is shown.; A PDF address was returned - when it is opened after 5 minutes : it is refused; an address made for one customer does not open another customer's file.; A stored certificate file whose content was changed - when it is read : the checksum fails and the file is refused.; A download - when it succeeds : an audit entry with who, what and when is written. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08). The security test TC-CUS07-003-S02 of AC-SEC-CUS-17-01 passes, and `@owasp A01 AC-SEC-CUS-17-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S03 of AC-SEC-CUS-17-02 passes, and `@owasp A03 AC-SEC-CUS-17-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S04 of AC-SEC-CUS-17-03 passes, and `@owasp A08 AC-SEC-CUS-17-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-003-S06 of AC-SEC-CUS-17-05 passes, and `@owasp A09 AC-SEC-CUS-17-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-003-BE-05 CertificateFileException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/certificates/src/errors/certificate-file.exception.ts` (new). Test file: `backend/libs/certificates/src/errors/certificate-file.exception.spec.ts`. |
| Classes and methods | CertificateFileException: toBody |
| What to do | `toBody`: Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Cases TC-CUS07-003-S04. Unit test: the error body holds the standard code and message and no personal data. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/errors/certificate-file.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-003-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-003-BE-01 | AC-US-CUS07-003-01, AC-US-CUS07-003-02, AC-US-CUS07-003-03, AC-US-CUS07-003-05 | TC-CUS07-003-P01, TC-CUS07-003-P02, TC-CUS07-003-P03, TC-CUS07-003-S02, TC-CUS07-003-C02 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | section 6, slice 3 |
| ST-CUS07-003-BE-02 | - | - | `backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts` | section 6, slice 3 |
| ST-CUS07-003-BE-03 | - | - | `backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts` | section 6, slice 3 |
| ST-CUS07-003-BE-04 | AC-US-CUS07-003-01, AC-US-CUS07-003-02, AC-US-CUS07-003-03, AC-US-CUS07-003-05, AC-US-CUS07-003-06, AC-US-CUS07-003-07, AC-US-CUS07-003-09, AC-US-CUS07-003-11 | TC-CUS07-003-J01, TC-CUS07-003-J02, TC-CUS07-003-J03, TC-CUS07-003-S02, TC-CUS07-003-S03, TC-CUS07-003-S04, TC-CUS07-003-S06, TC-CUS07-003-S08 | `backend/libs/certificates/src/services/certificate-download.service.ts` | section 6, slice 3 |
| ST-CUS07-003-BE-05 | AC-US-CUS07-003-07 | TC-CUS07-003-S04 | `backend/libs/certificates/src/errors/certificate-file.exception.ts` | section 6, slice 3 |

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
| TBD-CUS07-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
