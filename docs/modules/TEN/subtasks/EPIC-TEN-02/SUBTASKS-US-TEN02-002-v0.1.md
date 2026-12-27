# Sub-tasks · US-TEN02-002 Platform adds and edits a dealer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-002 Platform adds and edits a dealer (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 9 |
| Acceptance criteria | 11 (6 security) |
| Contracts | API-NET-02, API-NET-03 |
| Items decided later (TBD) | TBD-TEN02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-002-01 | AC-TEN02-35-07 | Given a name, city and a new dealer code, when the Tenant Administrator adds a dealer (API-NET-02), then the dealer is saved under the own tenant as Active, an audit entry is written, and the answer returns the dealer so the QR code can be shown at once. | TC-TEN02-002-J01 | TC-TEN02-002-P01 | ST-TEN02-002-BE-04, ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-02 | AC-TEN02-35-08 | Given a dealer code that already exists in the same tenant, when a dealer is added (API-NET-02), then the call is refused with a conflict error naming the dealer code field and nothing is saved. | TC-TEN02-002-J02 | TC-TEN02-002-P02 | ST-TEN02-002-BE-04, ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-03 | AC-TEN02-35-09 | Given a dealer code that does not follow the code format, or a missing name, city or code, when a dealer is added (API-NET-02), then the call is refused with an error naming each wrong field and nothing is saved. | TC-TEN02-002-J03 | TC-TEN02-002-P03 | ST-TEN02-002-BE-04, ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-04 | AC-TEN02-35-10 | Given the same add request is sent twice (double click or retry), when the second arrives, then no second dealer is created. | TC-TEN02-002-J04 | TC-TEN02-002-P04 | ST-TEN02-002-BE-04, ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-05 | AC-TEN02-35-13 | Given an existing dealer, when its name, city or group is changed (API-NET-03), then the change is saved, the dealer code and the dealer's customers are unchanged, and an audit entry shows who changed what. | TC-TEN02-002-J05 | TC-TEN02-002-P05 | ST-TEN02-002-BE-04, ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-06 | AC-SEC-TEN02-35-01 | Given a caller who is not a Tenant Administrator of the tenant (for example a Content Owner, a customer or no token), when any dealer operation API-NET-01 to API-NET-07 is called directly, then it is refused with the standard error and a security-log entry is written. | TC-TEN02-002-S01 (security) | - | ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-07 | AC-SEC-TEN02-35-02 | Given a dealer id or a dealer code of another tenant, when it is used in API-NET-03 to API-NET-06, then the dealer is neither returned nor changed. | TC-TEN02-002-S02 (security) | - | ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-08 | AC-SEC-TEN02-35-03 | Given the tenant comes from the signed token, when a request body or address carries a different tenant id, then it is ignored. | TC-TEN02-002-S03 (security) | - | ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-09 | AC-SEC-TEN02-35-04 | Given a dealer name, city, code, search text or group with quote, comment or markup characters, when it is saved or searched, then it is treated as plain text, no query changes, and the page shows it as text. | TC-TEN02-002-S04 (security) | - | ST-TEN02-002-BE-05, ST-TEN02-002-BE-06 |
| AC-US-TEN02-002-10 | AC-SEC-TEN02-35-07 | Given activate, deactivate or create is sent twice, when the second arrives, then it has no second effect. | TC-TEN02-002-S05 (security) | - | ST-TEN02-002-BE-09 |
| AC-US-TEN02-002-11 | AC-SEC-TEN02-35-11 | Given a dealer is created, edited, activated, deactivated, or a QR code is read, when it happens, then an audit entry with who, what, when and result is written. | TC-TEN02-002-S06 (security) | - | ST-TEN02-002-BE-04 |

| Contract | Contract check | Card |
|---|---|---|
| API-NET-02 | TC-TEN02-002-C02 | ST-TEN02-002-BE-09 |
| API-NET-03 | TC-TEN02-002-C03 | ST-TEN02-002-BE-09 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| ActionFailedException | ST-PLT01-006-BE-07 | ST-TEN02-002-BE-04 |
| AuditWriter | ST-PLT01-012-BE-01 | ST-TEN02-002-BE-04 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN02-002-BE-01 |
| IdempotencyInterceptor | ST-PLT01-005-BE-03 | ST-TEN02-002-BE-09 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TEN02-002-BE-08 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-TEN02-002-BE-09 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TEN02-002-BE-05, ST-TEN02-002-BE-06, ST-TEN02-002-BE-07, ST-TEN02-002-BE-09 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TEN02-002-BE-04 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| DealerRepository | ST-TEN02-001-BE-04 | ST-TEN02-002-BE-01, ST-TEN02-002-BE-04 |
| DealerGroupPolicy | ST-TEN02-001-BE-08 | ST-TEN02-002-BE-04 |

## 4. Work order (test first)

Start with card ST-TEN02-002-BE-09: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-002-BE-09 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-002-BE-02 | supporting unit test | DealerCodeTakenException: (409 DEALER_CODE_TAKEN) |
| 2 | ST-TEN02-002-BE-03 | supporting unit test | DealerNotFoundException: (404 NOT_FOUND) |
| 3 | ST-TEN02-002-BE-01 | supporting unit test | DealerCodePolicy: assertFormat, assertUnique |
| 4 | ST-TEN02-002-BE-04 | TC-TEN02-002-J01, TC-TEN02-002-J02, TC-TEN02-002-J03, TC-TEN02-002-J04, TC-TEN02-002-J05, TC-TEN02-002-S06 | DealerCommandService: create, update |
| 5 | ST-TEN02-002-BE-05 | TC-TEN02-002-S04 | CreateDealerDto: schema |
| 6 | ST-TEN02-002-BE-06 | TC-TEN02-002-S04 | UpdateDealerDto: schema |
| 7 | ST-TEN02-002-BE-07 | supporting unit test | DealerDto: (response shape) |
| 8 | ST-TEN02-002-BE-08 | supporting unit test | DealerTransformer: toDealer |
| 9 | ST-TEN02-002-BE-09 | TC-TEN02-002-P01, TC-TEN02-002-P02, TC-TEN02-002-P03, TC-TEN02-002-P04, TC-TEN02-002-P05, TC-TEN02-002-S01, TC-TEN02-002-S02, TC-TEN02-002-S03, TC-TEN02-002-S05, TC-TEN02-002-C02, TC-TEN02-002-C03 | DealerWriteController: create, update |

## 5. The sub-tasks

### ST-TEN02-002-BE-01 DealerCodePolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/policies/dealer-code.policy.ts` (new). Test file: `backend/libs/dealers/src/policies/dealer-code.policy.spec.ts`. |
| Classes and methods | DealerCodePolicy: assertFormat, assertUnique |
| What to do | `assertFormat`:<br>1. Accept plain letters, digits and dashes within the length limit (limits in point P-4 of the LLD, suggested); refuse markup and spaces with a field error.<br>2. The code is never edited after the dealer is created (DealerCommandService.update).<br>`assertUnique`:<br>1. Call DealerRepository.findByCode inside the same transaction as the insert; when a dealer of the same tenant has the code, throw DealerCodeTakenException (409 DEALER_CODE_TAKEN).<br>2. The tenant filter comes from BaseModel.forTenant; a code of another tenant is not visible and does not clash. |
| Depends on | DealerCommandService.update (ST-TEN02-002-BE-04); DealerRepository.findByCode (ST-TEN02-001-BE-04); DealerCodeTakenException (ST-TEN02-002-BE-02); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-TEN02-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/policies/dealer-code.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-02 DealerCodeTakenException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/errors/dealer-code-taken.exception.ts` (new). Test file: `backend/libs/dealers/src/errors/dealer-code-taken.exception.spec.ts`. |
| Classes and methods | DealerCodeTakenException: (409 DEALER_CODE_TAKEN) |
| What to do | 1. LLD says: (409 DEALER_CODE_TAKEN)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-TEN02-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/errors/dealer-code-taken.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-03 DealerNotFoundException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/errors/dealer-not-found.exception.ts` (new). Test file: `backend/libs/dealers/src/errors/dealer-not-found.exception.spec.ts`. |
| Classes and methods | DealerNotFoundException: (404 NOT_FOUND) |
| What to do | 1. LLD says: (404 NOT_FOUND)<br>2. Carry the error code and a safe message; no name, number or code value in the message. |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-TEN02-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/errors/dealer-not-found.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-04 DealerCommandService

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/services/dealer-command.service.ts` (new). Test file: `backend/libs/dealers/src/services/dealer-command.service.spec.ts`. |
| Classes and methods | DealerCommandService: create, update |
| What to do | **Call AuditWriter.record** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`create`: Validate code format (DealerCodePolicy.assertFormat); in one transaction (TransactionHelper.run) check the code is new in the tenant (assertUnique), insert the dealer as Active (DealerRepository.insert), write the audit entry with who, what, when and result (AuditWriter.record); on any failure the transaction is undone and the standard error is returned (ActionFailedException)<br>`update`: Read the dealer of the tenant (not found for another tenant); change name, city or group only (the code is never edited); check group on the tenant list (DealerGroupPolicy.assertGroup); write and audit in one transaction |
| Depends on | DealerCodePolicy (ST-TEN02-002-BE-01); DealerRepository.insert (ST-TEN02-001-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); DealerGroupPolicy.assertGroup (ST-TEN02-001-BE-08); ActionFailedException (LLD-EPIC-PLT-01, ST-PLT01-006-BE-07) |
| Test first | Cases TC-TEN02-002-J01, TC-TEN02-002-J02, TC-TEN02-002-J03, TC-TEN02-002-J04, TC-TEN02-002-J05, TC-TEN02-002-S06. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/dealer-command.service.ts` |
| OWASP | A09 · AC-SEC-TEN02-35-11 · Create, edit, activate, deactivate and QR code read each write an audit entry with who, what, when and result |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TEN02-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-002-J01, TC-TEN02-002-J02, TC-TEN02-002-J03, TC-TEN02-002-J04, TC-TEN02-002-J05, TC-TEN02-002-S06). The security test TC-TEN02-002-S06 of AC-SEC-TEN02-35-11 passes, and `@owasp A09 AC-SEC-TEN02-35-11` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-05 CreateDealerDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/dtos/dealers/create-dealer.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/create-dealer.dto.spec.ts`. |
| Classes and methods | CreateDealerDto: schema |
| What to do | `schema`: Name, city, code and group are plain text within length limits; unknown fields refused; type and manager stored only (point P-4) |
| Depends on | StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN02-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/create-dealer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-06 UpdateDealerDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/dealers/update-dealer.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/update-dealer.dto.spec.ts`. |
| Classes and methods | UpdateDealerDto: schema |
| What to do | `schema`:<br>1. The fields of API-NET-03 (name, type, required, rule):<br>2. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>3. field dealerId (path) : string : required yes : A dealer of the signed-in tenant; any other id answers as not found<br>4. field name : string 2 to 80 : required no : Plain text<br>5. field city : string 2 to 60 : required no : Plain text<br>6. field group : string : required no : As API-NET-02<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TEN02-002-S04. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/update-dealer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-002-S04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-07 DealerDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/dealers/dealer.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/dealers/dealer.dto.spec.ts`. |
| Classes and methods | DealerDto: (response shape) |
| What to do | 1. LLD says: (response shape)<br>2. The fields of API-NET-02 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field name : string 2 to 80 : required yes : Plain text<br>5. field city : string 2 to 60 : required yes : Plain text<br>6. field code : string, tenant's code format (sample HM-RJ-0142) : required yes : Unique within the tenant; the same code may exist in another tenant<br>7. field group : string : required no : Pilot, control or region (open point P-2)<br>8. field type : drive-safe-room / qr-poster / comparison-only : required no : Named in FR-003.1; not on the HF add panel (open point P-1)<br>9. field manager : {name, email} : required no : Stored only in phase 1 (open point P-8)<br>10. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-TEN02-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/dtos/dealers/dealer.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-08 DealerTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/dealer.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/dealer.transformer.spec.ts`. |
| Classes and methods | DealerTransformer: toDealer |
| What to do | `toDealer`:<br>1. Return only what the contract answers: 201 {data:{dealerId, name, city, code, group, type, customers, status}} (suggested shape); the dealer is Active and the QR code can be asked for at once (API-NET-06)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TEN02-002. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/transformer/dealer.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-002-BE-09 DealerWriteController

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/controllers/dealers/dealer-write.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/dealers/dealer-write.controller.spec.ts`. |
| Classes and methods | DealerWriteController: create, update |
| What to do | **Call IdempotencyInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`create`: Role check; tenant from the token (a tenant id in the body is ignored: the DTO has no such field and the pipe refuses unknown fields); replay the first answer for a repeated key (IdempotencyInterceptor); one call to the service<br>`update`:<br>1. Route: POST /api/admin/v1/dealers (contract API-NET-02).<br>2. Refusals the contract names: 409 CONFLICT; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); DealerCommandService.create (ST-TEN02-002-BE-04); CreateDealerDto (ST-TEN02-002-BE-05); UpdateDealerDto (ST-TEN02-002-BE-06); DealerDto (ST-TEN02-002-BE-07); DealerTransformer (ST-TEN02-002-BE-08) |
| Test first | Cases TC-TEN02-002-C02, TC-TEN02-002-C03, TC-TEN02-002-P01, TC-TEN02-002-P02, TC-TEN02-002-P03, TC-TEN02-002-P04, TC-TEN02-002-P05, TC-TEN02-002-S01, TC-TEN02-002-S02, TC-TEN02-002-S03, TC-TEN02-002-S05. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/controllers/dealers/dealer-write.controller.ts` |
| OWASP | A01, A03, A04 · AC-SEC-TEN02-35-01; AC-SEC-TEN02-35-02; AC-SEC-TEN02-35-03; AC-SEC-TEN02-35-04; AC-SEC-TEN02-35-07 · Create, activate or deactivate sent twice has no second effect; Also proved here, built in another card: AC-SEC-TEN02-35-01 Only a Tenant Administrator of the tenant may use any dealer operation; a content owner, a customer or no token is refused with a log entry (built in ST-TEN02-001-BE-13, Reuse RouteGuard.canActivate (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-02 A dealer id or code of another tenant is neither returned nor changed (answered as not found) (built in ST-TEN02-001-BE-04, Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-03 The tenant comes from the signed token; a tenant id in a body or address is ignored (built in ST-TEN02-001-BE-09, Reuse TenantContext.requireTenant (LLD-EPIC-PLT-01)); AC-SEC-TEN02-35-04 Name, city, code, search text and group with quote, comment or markup characters are treated as plain text (built in ST-TEN02-001-BE-10, Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-002-C02, TC-TEN02-002-C03, TC-TEN02-002-P01, TC-TEN02-002-P02, TC-TEN02-002-P03, TC-TEN02-002-P04, TC-TEN02-002-P05, TC-TEN02-002-S01, TC-TEN02-002-S02, TC-TEN02-002-S03, TC-TEN02-002-S05). The security test TC-TEN02-002-S05 of AC-SEC-TEN02-35-07 passes, and `@owasp A04 AC-SEC-TEN02-35-07` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-002-BE-01 | - | - | `backend/libs/dealers/src/policies/dealer-code.policy.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-02 | - | - | `backend/libs/dealers/src/errors/dealer-code-taken.exception.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-03 | - | - | `backend/libs/dealers/src/errors/dealer-not-found.exception.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-04 | AC-US-TEN02-002-01, AC-US-TEN02-002-02, AC-US-TEN02-002-03, AC-US-TEN02-002-04, AC-US-TEN02-002-05, AC-US-TEN02-002-11 | TC-TEN02-002-J01, TC-TEN02-002-J02, TC-TEN02-002-J03, TC-TEN02-002-J04, TC-TEN02-002-J05, TC-TEN02-002-S06 | `backend/libs/dealers/src/services/dealer-command.service.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-05 | AC-US-TEN02-002-09 | TC-TEN02-002-S04 | `backend/apps/admin-api/src/dtos/dealers/create-dealer.dto.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-06 | AC-US-TEN02-002-09 | TC-TEN02-002-S04 | `backend/apps/admin-api/src/dtos/dealers/update-dealer.dto.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-07 | - | - | `backend/apps/admin-api/src/dtos/dealers/dealer.dto.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-08 | - | - | `backend/apps/admin-api/src/transformer/dealer.transformer.ts` | section 6, slice 2 |
| ST-TEN02-002-BE-09 | AC-US-TEN02-002-01, AC-US-TEN02-002-02, AC-US-TEN02-002-03, AC-US-TEN02-002-04, AC-US-TEN02-002-05, AC-US-TEN02-002-06, AC-US-TEN02-002-07, AC-US-TEN02-002-08, AC-US-TEN02-002-10 | TC-TEN02-002-P01, TC-TEN02-002-P02, TC-TEN02-002-P03, TC-TEN02-002-P04, TC-TEN02-002-P05, TC-TEN02-002-S01, TC-TEN02-002-S02, TC-TEN02-002-S03, TC-TEN02-002-S05, TC-TEN02-002-C02, TC-TEN02-002-C03 | `backend/apps/admin-api/src/controllers/dealers/dealer-write.controller.ts` | section 6, slice 2 |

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
| TBD-TEN02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
