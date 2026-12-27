# Sub-tasks · US-TEN02-004 Platform gives each dealer its own QR code and web address (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-004 Platform gives each dealer its own QR code and web address (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 5 (4 security) |
| Contracts | API-AUTH-09, API-NET-06 |
| Items decided later (TBD) | TBD-TEN02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-004-01 | AC-TEN02-35-18 | Given an existing dealer, when its QR code is asked for (API-NET-06), then the answer gives the dealer's own printable QR code and web address, and the address carries a signed dealer token that fixes the tenant and the dealer. | TC-TEN02-004-J01 | TC-TEN02-004-P01 | ST-TEN02-004-BE-07, ST-TEN02-004-BE-09 |
| AC-US-TEN02-004-02 | AC-SEC-TEN02-35-01 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-004-S01 (security) | - |  |
| AC-US-TEN02-004-03 | AC-SEC-TEN02-35-02 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-004-S02 (security) | - |  |
| AC-US-TEN02-004-04 | AC-SEC-TEN02-35-08 | Given the QR address, when its token is changed by even one character, or made for another dealer, then the welcome screen refuses it and shows no dealer. | TC-TEN02-004-S03 (security) | - | ST-TEN02-004-BE-01 |
| AC-US-TEN02-004-05 | AC-SEC-TEN02-35-11 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-004-S04 (security) | - |  |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-06 | TC-TEN02-004-C06 | ST-TEN02-004-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ActionFailedException | ST-PLT01-006-BE-07 | ST-TEN02-004-BE-06 |
| AuditInterceptor | ST-PLT01-012-BE-03 | ST-TEN02-004-BE-09 |
| HmacSigner | ST-PLT01-004-BE-06 | ST-TEN02-004-BE-01 |
| KeyServicePort | ST-PLT01-008-BE-04 | ST-TEN02-004-BE-01 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-004-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN02-004-BE-08 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerRepository | ST-TEN02-001-BE-04 | ST-TEN02-004-BE-07 |

## 4. Work order (test first)

Start with card ST-TEN02-004-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-004-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-004-BE-02 | supporting unit test | BadDealerTokenException: (400 DEALER_LINK_INVALID) |
| 2 | ST-TEN02-004-BE-03 | supporting unit test | TenantAddressPort: baseAddress |
| 3 | ST-TEN02-004-BE-05 | supporting unit test | QrImagePort: render |
| 4 | ST-TEN02-004-BE-04 | supporting unit test | FixedTenantAddress: baseAddress |
| 5 | ST-TEN02-004-BE-01 | TC-TEN02-004-S03 | DealerTokenService: issue, verify |
| 6 | ST-TEN02-004-BE-06 | supporting unit test | QrImageAdapter: render |
| 7 | ST-TEN02-004-BE-07 | TC-TEN02-004-J01 | DealerQrService: read |
| 8 | ST-TEN02-004-BE-08 | supporting unit test | DealerQrDto: (response shape) |
| 9 | ST-TEN02-004-BE-09 | TC-TEN02-004-P01, TC-TEN02-004-C06 | DealerQrController: read |

## 5. The sub-tasks

### ST-TEN02-004-BE-01 DealerTokenService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/services/dealer-token.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-token.service.spec.ts`. |
| Classes and methods | DealerTokenService: issue, verify |
| What to do | **Call HmacSigner.verify** (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) for control A08; do not rebuild it.<br>`issue`: Value is tenant id, dealer id and an expiry-free version marker, signed with the named key (HmacSigner.sign, key by KeyServicePort.getKey); only the signature, not the key, travels<br>`verify`: Check the signature with HmacSigner.verify; a token changed by one character, or signed for another dealer or tenant, throws BadDealerTokenException; the answer for the customer shows no dealer and no detail |
| Depends on | HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); BadDealerTokenException (ST-TEN02-004-BE-02) |
| Test first | Cases TC-TEN02-004-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-token.service.ts` |
| OWASP | A08 · AC-SEC-TEN02-35-08 · A dealer token changed by one character, or made for another dealer, is refused by the welcome screen and shows no dealer |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-004-S03). The security test TC-TEN02-004-S03 of AC-SEC-TEN02-35-08 passes, and `@owasp A08 AC-SEC-TEN02-35-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-02 BadDealerTokenException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/errors/bad-dealer-token.exception.ts` (new). Test file: `backend/libs/dealers/src/errors/bad-dealer-token.exception.spec.ts`. |
| Classes and methods | BadDealerTokenException: (400 DEALER_LINK_INVALID) |
| What to do | 1. LLD says: (400 DEALER_LINK_INVALID)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/errors/bad-dealer-token.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-03 TenantAddressPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/ports/tenant-address.port.ts` (new). Test file: `backend/libs/dealers/src/ports/tenant-address.port.spec.ts`. |
| Classes and methods | TenantAddressPort: baseAddress |
| What to do | Contract of baseAddress: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/tenant-address.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-04 FixedTenantAddress

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/ports/fixed-tenant-address.fakes.ts` (new). Test file: `backend/libs/dealers/src/ports/fixed-tenant-address.fakes.spec.ts`. |
| Classes and methods | FixedTenantAddress: baseAddress |
| What to do | `baseAddress`: Behave as the real class will, from the values given to seed(); keep everything in memory. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/fixed-tenant-address.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-05 QrImagePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/ports/qr-image.port.ts` (new). Test file: `backend/libs/dealers/src/ports/qr-image.port.spec.ts`. |
| Classes and methods | QrImagePort: render |
| What to do | Contract of render: input, answer and refusals as in the register of LLD section 3 (owner epic). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/qr-image.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-06 QrImageAdapter

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/adapters/qr-image.adapter.ts` (new). Test file: `backend/libs/dealers/src/adapters/qr-image.adapter.spec.ts`. |
| Classes and methods | QrImageAdapter: render |
| What to do | `render`:<br>1. Take the web address built by DealerQrService.read; encode it with the QR library chosen at the dependency review (open point P-5); return a PNG.<br>2. Add no text, tenant name or dealer detail to the picture: the address carries the signed token only.<br>3. A library failure is raised as ActionFailedException so that the standard error body is returned. |
| Depends on | DealerQrService.read (ST-TEN02-004-BE-07); ActionFailedException (LLD-EPIC-PLT-01, ST-PLT01-006-BE-07) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/adapters/qr-image.adapter.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-07 DealerQrService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/services/dealer-qr.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-qr.service.spec.ts`. |
| Classes and methods | DealerQrService: read |
| What to do | `read`: Read the dealer of the tenant (DealerRepository.findById); make the signed token (DealerTokenService.issue); build the web address from the tenant base address and the token; draw the picture (QrImagePort.render); return name, city, code, address and picture. Picture type PNG, size set at the dependency review (point P-5) |
| Depends on | DealerRepository.findById (ST-TEN02-001-BE-04); DealerTokenService.issue (ST-TEN02-004-BE-01); TenantAddressPort.baseAddress (ST-TEN02-004-BE-03); QrImagePort.render (ST-TEN02-004-BE-05) |
| Test first | Cases TC-TEN02-004-J01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-qr.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-004-J01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-08 DealerQrDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/dtos/dealers/dealer-qr.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/dealer-qr.dto.spec.ts`. |
| Classes and methods | DealerQrDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-NET-06 (name, type, required, rule):<br>3. field dealerId (path) : string : required yes : A dealer of the signed-in tenant<br>4. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN02-004. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer-qr.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-004-BE-09 DealerQrController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/dealers/dealer-qr.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/dealers/dealer-qr.controller.spec.ts`. |
| Classes and methods | DealerQrController: read |
| What to do | `read`: Role check; audit mark @Audited('dealer.qr.read'); the dealer id is looked up inside the tenant only; one call to the service<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); AuditInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-012-BE-03); DealerQrService.read (ST-TEN02-004-BE-07); DealerQrDto (ST-TEN02-004-BE-08) |
| Test first | Cases TC-TEN02-004-C06, TC-TEN02-004-P01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-qr.controller.ts` |
| OWASP | A01, A09 · AC-SEC-TEN02-35-01; AC-SEC-TEN02-35-02; AC-SEC-TEN02-35-11 · Also proved here, built in another card: AC-SEC-TEN02-35-01 Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry (built in ST-TEN02-001-BE-13, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-02 A dealer id or code of another tenant is neither returned nor changed (answered as not found) (built in ST-TEN02-001-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-11 Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result (built in ST-TEN02-002-BE-04, Reuse AuditWriter.record (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-004-C06, TC-TEN02-004-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-004-BE-01 | AC-US-TEN02-004-04 | TC-TEN02-004-S03 | `backend/libs/dealers/src/services/dealer-token.service.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-02 | - | - | `backend/libs/dealers/src/errors/bad-dealer-token.exception.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-03 | - | - | `backend/libs/dealers/src/ports/tenant-address.port.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-04 | - | - | `backend/libs/dealers/src/ports/fixed-tenant-address.fakes.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-05 | - | - | `backend/libs/dealers/src/ports/qr-image.port.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-06 | - | - | `backend/libs/dealers/src/adapters/qr-image.adapter.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-07 | AC-US-TEN02-004-01 | TC-TEN02-004-J01 | `backend/libs/dealers/src/services/dealer-qr.service.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-08 | - | - | `backend/apps/admin-api/src/dtos/dealers/dealer-qr.dto.ts` | section 6, slice 4 |
| ST-TEN02-004-BE-09 | AC-US-TEN02-004-01 | TC-TEN02-004-P01, TC-TEN02-004-C06 | `backend/apps/admin-api/src/controllers/dealers/dealer-qr.controller.ts` | section 6, slice 4 |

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
| TBD-TEN02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
