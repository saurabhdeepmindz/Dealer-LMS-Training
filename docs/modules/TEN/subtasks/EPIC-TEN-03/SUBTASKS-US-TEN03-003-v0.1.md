# Sub-tasks · US-TEN03-003 Platform lists the certificates of a tenant (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN03-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN03-003 Platform lists the certificates of a tenant (phase 1) |
| Epic | EPIC-TEN-03 (Results: dashboard, customers, certificates, exports and reports) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-03-results-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 9 (3 security) |
| Contracts | API-RES-04 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN03-003-01 | AC-TEN03-37-01 | Given a Tenant Administrator, when the register is requested (API-RES-04), then it returns only certificates of the own tenant with Serial number, Name, Dealer, Date issued and Status Valid or Revoked, in pages. | TC-TEN03-003-J01 | TC-TEN03-003-P01 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-02 | AC-TEN03-37-02 | Given the register, when it is requested, then it also returns the counts Issued, Valid and Revoked. | TC-TEN03-003-J02 | TC-TEN03-003-P02 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-03 | AC-TEN03-37-03 | Given a search by serial number or name and a status, when the register is requested, then only matching certificates are returned. | TC-TEN03-003-J03 | TC-TEN03-003-P03 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-04 | AC-TEN03-37-04 | Given a revoked certificate, when the register is returned, then it carries the written reason. | TC-TEN03-003-J04 | TC-TEN03-003-P04 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-05 | AC-TEN03-37-08 | Given no certificate has been issued, when the register is requested, then the counts are 0 and the list is empty, with no error. | TC-TEN03-003-J05 | TC-TEN03-003-P05 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-06 | AC-TEN03-37-11 | Given a search that matches no certificate, when the register is requested, then the answer is an empty list with no error. | TC-TEN03-003-J06 | TC-TEN03-003-P06 | ST-TEN03-003-BE-04, ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-07 | AC-SEC-TEN03-37-01 | Given a caller who is not a Tenant Administrator of the tenant, when API-RES-04, API-RES-05 or API-RES-07 is called directly, then it is refused and a security-log entry is written; a Content Owner cannot revoke. | TC-TEN03-003-S01 (security) | - | ST-TEN03-003-BE-08 |
| AC-US-TEN03-003-08 | AC-SEC-TEN03-37-02 | Given a certificate id of another tenant, when it is read or revoked, then it is not found and not changed. | TC-TEN03-003-S02 (security) | - | ST-TEN03-003-BE-04 |
| AC-US-TEN03-003-09 | AC-SEC-TEN03-37-08 | Given the register response, when it is read, then it holds no mobile number. | TC-TEN03-003-S03 (security) | - | ST-TEN03-003-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| API-RES-04 | TC-TEN03-003-C04 | ST-TEN03-003-BE-08 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| RequestLimitsPolicy | ST-PLT01-007-BE-03 | ST-TEN03-003-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN03-003-BE-07 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN03-003-BE-08 |
| SearchTerm | ST-PLT01-002-BE-05 | ST-TEN03-003-BE-04 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-TEN03-003-BE-03, ST-TEN03-003-BE-04 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN03-003-BE-05, ST-TEN03-003-BE-06, ST-TEN03-003-BE-08 |

## 4. Work order (test first)

Start with card ST-TEN03-003-BE-08: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN03-003-BE-08 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN03-003-BE-01 | supporting unit test | CertificateStorePort: findPage, findOne, countByStatus, markRevoked |
| 2 | ST-TEN03-003-BE-02 | supporting unit test | InMemoryCertificateStore: findPage, findOne, countByStatus, markRevoked, seed |
| 3 | ST-TEN03-003-BE-03 | supporting unit test | CertificateListFields: sortNames, filterNames |
| 4 | ST-TEN03-003-BE-04 | TC-TEN03-003-J01, TC-TEN03-003-J02, TC-TEN03-003-J03, TC-TEN03-003-J04, TC-TEN03-003-J05, TC-TEN03-003-J06, TC-TEN03-003-S02 | CertificateRegisterService: list |
| 5 | ST-TEN03-003-BE-05 | supporting unit test | CertificateListQueryDto: schema |
| 6 | ST-TEN03-003-BE-06 | supporting unit test | CertificateListItemDto: (response shape) |
| 7 | ST-TEN03-003-BE-07 | TC-TEN03-003-S03 | CertificateRegisterTransformer: toItem, toPage |
| 8 | ST-TEN03-003-BE-08 | TC-TEN03-003-P01, TC-TEN03-003-P02, TC-TEN03-003-P03, TC-TEN03-003-P04, TC-TEN03-003-P05, TC-TEN03-003-P06, TC-TEN03-003-S01, TC-TEN03-003-C04 | CertificateRegisterController: list |

## 5. The sub-tasks

### ST-TEN03-003-BE-01 CertificateStorePort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/ports/certificate-store.port.ts` (new). Test file: `backend/libs/certificates/src/ports/certificate-store.port.spec.ts`. |
| Classes and methods | CertificateStorePort: findPage, findOne, countByStatus, markRevoked |
| What to do | Contract of findPage: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateStoreAdapter (LLD-EPIC-CUS-07, ST-CUS07-001-BE-07) over the certificate repository; the register and revoke classes use only this port.).<br>`findPage`: Contract of findOne: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateStoreAdapter (LLD-EPIC-CUS-07, ST-CUS07-001-BE-07) over the certificate repository; the register and revoke classes use only this port.).<br>`findOne`: Contract of countByStatus: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateStoreAdapter (LLD-EPIC-CUS-07, ST-CUS07-001-BE-07) over the certificate repository; the register and revoke classes use only this port.).<br>`countByStatus`: Contract of markRevoked: input, answer and refusals as in the register of LLD section 3 (Implemented by CertificateStoreAdapter (LLD-EPIC-CUS-07, ST-CUS07-001-BE-07) over the certificate repository; the register and revoke classes use only this port.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-TEN03-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/ports/certificate-store.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-02 InMemoryCertificateStore

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/ports/in-memory-certificate-store.fakes.ts` (new). Test file: `backend/libs/certificates/src/ports/in-memory-certificate-store.fakes.spec.ts`. |
| Classes and methods | InMemoryCertificateStore: findPage, findOne, countByStatus, markRevoked, seed |
| What to do | `findPage`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`findOne`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`countByStatus`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`markRevoked`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-TEN03-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/ports/in-memory-certificate-store.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-03 CertificateListFields

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/constants/certificate-list-fields.ts` (new). Test file: `backend/libs/certificates/src/constants/certificate-list-fields.spec.ts`. |
| Classes and methods | CertificateListFields: sortNames, filterNames |
| What to do | `sortNames`:<br>1. Return the fixed list: serial, name, dealer, date, status (suggested; the HF table columns).<br>2. SortFilterWhitelist.assertFilter refuses any other name.<br>`filterNames`: Return the fixed list: search text, status (valid or revoked), dealer (API-RES-04). |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN03-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/constants/certificate-list-fields.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-04 CertificateRegisterService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/certificates/src/services/certificate-register.service.ts` (new). Test file: `backend/libs/certificates/src/services/certificate-register.service.spec.ts`. |
| Classes and methods | CertificateRegisterService: list |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>`list`: Validate status and dealer filters (SortFilterWhitelist.assertFilter); search as plain text (SearchTerm.toLikePattern); page at most 100 (RequestLimitsPolicy.assertWithin); read the page and the counts issued, valid and revoked (CertificateStorePort.findPage, countByStatus; a certificate of another tenant is not found); a revoked row carries its reason |
| Depends on | SortFilterWhitelist.assertFilter (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); SearchTerm.toLikePattern (LLD-EPIC-PLT-01, ST-PLT01-002-BE-05); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); CertificateStorePort.findPage (ST-TEN03-003-BE-01) |
| Test first | Cases TC-TEN03-003-J01, TC-TEN03-003-J02, TC-TEN03-003-J03, TC-TEN03-003-J04, TC-TEN03-003-J05, TC-TEN03-003-J06, TC-TEN03-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/certificates/src/services/certificate-register.service.ts` |
| OWASP | A01 · AC-SEC-TEN03-37-02 · A certificate id of another tenant is not found and not changed |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-003-J01, TC-TEN03-003-J02, TC-TEN03-003-J03, TC-TEN03-003-J04, TC-TEN03-003-J05, TC-TEN03-003-J06, TC-TEN03-003-S02). The security test TC-TEN03-003-S02 of AC-SEC-TEN03-37-02 passes, and `@owasp A01 AC-SEC-TEN03-37-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-05 CertificateListQueryDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.spec.ts`. |
| Classes and methods | CertificateListQueryDto: schema |
| What to do | `schema`:<br>1. The fields of API-RES-04 (name, type, required, rule):<br>2. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>3. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>4. field search (query) : string, up to 80 : required no : Serial number or name<br>5. field status (query) : valid / revoked : required no : -<br>6. field dealer (query) : string : required no : A dealer of the tenant<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-06 CertificateListItemDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/reports/certificate-list-item.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/reports/certificate-list-item.dto.spec.ts`. |
| Classes and methods | CertificateListItemDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-RES-04 (name, type, required, rule):<br>3. field limit (query) : integer 1 to 100 : required no : Default 20, maximum 100 (register fact 1)<br>4. field cursor (query) : string : required no : From the last answer (meta.nextCursor)<br>5. field search (query) : string, up to 80 : required no : Serial number or name<br>6. field status (query) : valid / revoked : required no : -<br>7. field dealer (query) : string : required no : A dealer of the tenant<br>8. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN03-003. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/dtos/reports/certificate-list-item.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-07 CertificateRegisterTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/transformer/certificate-register.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/certificate-register.transformer.spec.ts`. |
| Classes and methods | CertificateRegisterTransformer: toItem, toPage |
| What to do | **Call ResponseMapper.map** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) for control A02; do not rebuild it.<br>`toItem`: Return certificate id, serial, holder name, dealer, date, status and reason (only on a revoked row); no mobile number anywhere (ResponseMapper.map)<br>`toPage`:<br>1. Return only what the contract answers: 200 {data:[{certificateId, serial, name, dealer, issuedAt, status, reason}], meta:{total, nextCursor, counts:{issued, valid, revoked}}} (suggested shape); reason only on a revoked certificate; no mobile number<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-TEN03-003-S03. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/transformer/certificate-register.transformer.ts` |
| OWASP | A02 · AC-SEC-TEN03-37-08 · The certificate register response holds no mobile number |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-003-S03). The security test TC-TEN03-003-S03 of AC-SEC-TEN03-37-08 passes, and `@owasp A02 AC-SEC-TEN03-37-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN03-003-BE-08 CertificateRegisterController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/reports/certificate-register.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/reports/certificate-register.controller.spec.ts`. |
| Classes and methods | CertificateRegisterController: list |
| What to do | **Call RouteGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01) for control A01; do not rebuild it.<br>`list`: Role check by RouteGuard; tenant from the token; validate; one call to the service<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); CertificateRegisterService.list (ST-TEN03-003-BE-04); CertificateListQueryDto (ST-TEN03-003-BE-05); CertificateListItemDto (ST-TEN03-003-BE-06); CertificateRegisterTransformer (ST-TEN03-003-BE-07) |
| Test first | Cases TC-TEN03-003-C04, TC-TEN03-003-P01, TC-TEN03-003-P02, TC-TEN03-003-P03, TC-TEN03-003-P04, TC-TEN03-003-P05, TC-TEN03-003-P06, TC-TEN03-003-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/apps/admin-api/src/controllers/reports/certificate-register.controller.ts` |
| OWASP | A01 · AC-SEC-TEN03-37-01 · Only a Tenant Administrator of the tenant may list, revoke or export certificates; any other caller is refused and a security log entry is written |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN03-003-C04, TC-TEN03-003-P01, TC-TEN03-003-P02, TC-TEN03-003-P03, TC-TEN03-003-P04, TC-TEN03-003-P05, TC-TEN03-003-P06, TC-TEN03-003-S01). The security test TC-TEN03-003-S01 of AC-SEC-TEN03-37-01 passes, and `@owasp A01 AC-SEC-TEN03-37-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN03-003-BE-01 | - | - | `backend/libs/certificates/src/ports/certificate-store.port.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-02 | - | - | `backend/libs/certificates/src/ports/in-memory-certificate-store.fakes.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-03 | - | - | `backend/libs/certificates/src/constants/certificate-list-fields.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-04 | AC-US-TEN03-003-01, AC-US-TEN03-003-02, AC-US-TEN03-003-03, AC-US-TEN03-003-04, AC-US-TEN03-003-05, AC-US-TEN03-003-06, AC-US-TEN03-003-08 | TC-TEN03-003-J01, TC-TEN03-003-J02, TC-TEN03-003-J03, TC-TEN03-003-J04, TC-TEN03-003-J05, TC-TEN03-003-J06, TC-TEN03-003-S02 | `backend/libs/certificates/src/services/certificate-register.service.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-05 | - | - | `backend/apps/admin-api/src/dtos/reports/certificate-list-query.dto.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-06 | - | - | `backend/apps/admin-api/src/dtos/reports/certificate-list-item.dto.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-07 | AC-US-TEN03-003-09 | TC-TEN03-003-S03 | `backend/apps/admin-api/src/transformer/certificate-register.transformer.ts` | section 6, slice 3 |
| ST-TEN03-003-BE-08 | AC-US-TEN03-003-01, AC-US-TEN03-003-02, AC-US-TEN03-003-03, AC-US-TEN03-003-04, AC-US-TEN03-003-05, AC-US-TEN03-003-06, AC-US-TEN03-003-07 | TC-TEN03-003-P01, TC-TEN03-003-P02, TC-TEN03-003-P03, TC-TEN03-003-P04, TC-TEN03-003-P05, TC-TEN03-003-P06, TC-TEN03-003-S01, TC-TEN03-003-C04 | `backend/apps/admin-api/src/controllers/reports/certificate-register.controller.ts` | section 6, slice 3 |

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
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-03-results-v0.1.md, the story and the pseudo-code. |
