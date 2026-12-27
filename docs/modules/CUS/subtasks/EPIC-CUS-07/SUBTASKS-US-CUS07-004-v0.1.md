# Sub-tasks · US-CUS07-004 Platform gives the share text, picture and public check link

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS07-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS07-004 Platform gives the share text, picture and public check link |
| Epic | EPIC-CUS-07 (Safety Ready certificate, sharing and public check page) |
| Layer | Back end |
| Story size | Low |
| Built from | LLD-EPIC-CUS-07-certificate-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 3 |
| Acceptance criteria | 6 (5 security) |
| Contracts | API-CRT-03 |
| Items decided later (TBD) | TBD-CUS07-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS07-004-01 | AC-CUS-18-01 | Given a customer who earned the certificate, when the share data is read (API-CRT-03), then it returns the share text, the picture and the public check link. | TC-CUS07-004-J01 | TC-CUS07-004-P01 | ST-CUS07-004-BE-01, ST-CUS07-004-BE-03 |
| AC-US-CUS07-004-02 | AC-SEC-CUS-18-01 | Given a signed-in customer, when they call share (API-CRT-03) with another customer's certificate ID, then nothing is returned and the standard not-found error is shown. | TC-CUS07-004-S01 (security) | - | ST-CUS07-004-BE-03 |
| AC-US-CUS07-004-03 | AC-SEC-CUS-18-02 | Given the share text, picture and link, when they are read, then they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. | TC-CUS07-004-S02 (security) | - | ST-CUS07-004-BE-03 |
| AC-US-CUS07-004-04 | AC-SEC-CUS-18-03 | Given the share call is sent twice with the same idempotency key, when the second arrives, then the same answer is returned and nothing new is created. | TC-CUS07-004-S03 (security) | - | ST-CUS07-004-BE-01 |
| AC-US-CUS07-004-05 | AC-SEC-CUS-18-04 | Given a customer sends share requests faster than 30 a minute, when the limit is passed, then further calls are refused with the standard too-many-requests error. | TC-CUS07-004-S04 (security) | - | ST-CUS07-004-BE-01 |
| AC-US-CUS07-004-06 | AC-SEC-CUS-07-X-06 | Given a certificate of tenant A, when a signed-in customer of tenant B asks for its ID or serial number on a customer route, then nothing is returned. | TC-CUS07-004-S05 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-CRT-03 | TC-CUS07-004-C03 | ST-CUS07-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-CUS07-004-BE-03 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-CUS07-004-BE-01 |
| RateLimitGuard | ST-PLT01-007-BE-02 | ST-CUS07-004-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS07-004-BE-02 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CertificateRepository | ST-CUS07-001-BE-06 | ST-CUS07-004-BE-03 |
| CertificateFileRepository | ST-CUS07-001-BE-08 | ST-CUS07-004-BE-03 |
| CheckLinkService | ST-CUS07-002-BE-06 | ST-CUS07-004-BE-03 |
| CertificateIdParamDto | ST-CUS07-003-BE-02 | ST-CUS07-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS07-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS07-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS07-004-BE-03 | TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02 | ShareService: build |
| 2 | ST-CUS07-004-BE-02 | supporting unit test | ShareTransformer: toView |
| 3 | ST-CUS07-004-BE-01 | TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04, TC-CUS07-004-C03 | CertificateController: share |

## 5. The sub-tasks

### ST-CUS07-004-BE-01 CertificateController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` (extend). Test file: `backend/apps/customer-api/src/controllers/certificate/certificate.controller.spec.ts`. |
| Classes and methods | CertificateController: share |
| What to do | **Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>**Call RateLimitGuard** (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02) for control A04; do not rebuild it.<br>`share`:<br>1. IdempotencyInterceptor (control: same key, same answer, nothing new) and RateLimitGuard with 30 a minute for a customer (control).<br>2. CertificateIdParamDto.<br>3. ShareService.build.<br>4. ShareTransformer.toView.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | IdempotencyInterceptor (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); RateLimitGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); ShareService.build (ST-CUS07-004-BE-03); CertificateIdParamDto (ST-CUS07-003-BE-02); ShareTransformer.toView (ST-CUS07-004-BE-02) |
| Test first | Cases TC-CUS07-004-C03, TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` |
| OWASP | A01, A04 · AC-SEC-CUS-07-X-06; AC-SEC-CUS-18-03; AC-SEC-CUS-18-04 · The share call is sent twice with the same idempotency key - when the second arrives : the same answer is returned and nothing new is created.; A customer sends share requests faster than 30 a minute - when the limit is passed : further calls are refused with the standard too-many-requests error.; Also proved here, built in another card: AC-SEC-CUS-07-X-06 A certificate of tenant A - when a signed-in customer of tenant B asks for its ID or serial number on a customer route : nothing is returned. (built in ST-CUS07-002-BE-03, Reuse TenantContext (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-004-C03, TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04). The security test TC-CUS07-004-S03 of AC-SEC-CUS-18-03 passes, and `@owasp A04 AC-SEC-CUS-18-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-004-S04 of AC-SEC-CUS-18-04 passes, and `@owasp A04 AC-SEC-CUS-18-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-004-BE-02 ShareTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/customer-api/src/transformer/certificate/share.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/certificate/share.transformer.spec.ts`. |
| Classes and methods | ShareTransformer: toView |
| What to do | `toView`:<br>1. Call ResponseMapper.map with the shape: text, pictureAddress (when ready), checkLink.<br>2. No mobile number, dealer, full name or session value in any field (AC-SEC-CUS-17-04). |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-CUS07-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS07-004-BE-03 ShareService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/share.service.ts` (new). Test file: `backend/libs/certificates/src/services/share.service.spec.ts`. |
| Classes and methods | ShareService: build |
| What to do | **Call BaseModel** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**New control A02, built here:** The share text, picture and link - when they are read : they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them..<br>`build`:<br>1. CertificateRepository.findOwned (control: another customer's id gives the standard not-found error).<br>2. Build the text from first name, last initial, serial, certificate name and CheckLinkService.build only (control: no mobile number, dealer, full name or session value).<br>3. Add the address of the share picture (CertificateFileRepository.find, FileAddressPort.addressFor) when the image is ready.<br>4. AuditWriter.record. No outside service is called; the phone's own share sheet sends. |
| Depends on | CertificateRepository.findOwned (ST-CUS07-001-BE-06); CheckLinkService.build (ST-CUS07-002-BE-06); CertificateFileRepository.find (ST-CUS07-001-BE-08); FileAddressPort.addressFor (owner epic or framework; use the stand-in port until it exists); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/share.service.ts` |
| OWASP | A01, A02 · AC-SEC-CUS-18-01; AC-SEC-CUS-18-02 · A signed-in customer - when they call share (API-CRT-03) with another customer's certificate ID : nothing is returned and the standard not-found error is shown.; The share text, picture and link - when they are read : they hold only the first name and last initial, the serial number, the certificate name and the check link; no mobile number, dealer or session value is in them. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02). The security test TC-CUS07-004-S01 of AC-SEC-CUS-18-01 passes, and `@owasp A01 AC-SEC-CUS-18-01` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS07-004-S02 of AC-SEC-CUS-18-02 passes, and `@owasp A02 AC-SEC-CUS-18-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS07-004-BE-01 | AC-US-CUS07-004-01, AC-US-CUS07-004-04, AC-US-CUS07-004-05 | TC-CUS07-004-P01, TC-CUS07-004-S03, TC-CUS07-004-S04, TC-CUS07-004-C03 | `backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts` | section 6, slice 4 |
| ST-CUS07-004-BE-02 | - | - | `backend/apps/customer-api/src/transformer/certificate/share.transformer.ts` | section 6, slice 4 |
| ST-CUS07-004-BE-03 | AC-US-CUS07-004-01, AC-US-CUS07-004-02, AC-US-CUS07-004-03 | TC-CUS07-004-J01, TC-CUS07-004-S01, TC-CUS07-004-S02 | `backend/libs/certificates/src/services/share.service.ts` | section 6, slice 4 |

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
| TBD-CUS07-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-07-certificate-v0.1.md, the story and the pseudo-code. |
