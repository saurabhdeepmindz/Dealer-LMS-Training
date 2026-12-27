# Sub-tasks · US-TNT02-008 Tenant administrator asks the platform owner to change a limit (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT02-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT02-008 Tenant administrator asks the platform owner to change a limit (phase 1) |
| Epic | EPIC-TNT-02 (Models, limits and metering) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 6 |
| Acceptance criteria | 7 (5 security) |
| Contracts | API-SET-09 |
| Items decided later (TBD) | TBD-TNT02-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT02-008-01 | AC-TNT02-38-06 | Given the Tenant Administrator calls API-SET-09 with a limit name and a reason, then a change request is stored with the tenant, the requester and the time, the response is 201, and no limit changes. | TC-TNT02-008-J01 | TC-TNT02-008-P01 | ST-TNT02-008-BE-01, ST-TNT02-008-BE-03 |
| AC-US-TNT02-008-02 | AC-TNT02-38-07 | Given API-SET-09 without a limit name or without a reason, or with a limit name that is not one of the tenant's limits, then it is refused with a field error and nothing is stored. | TC-TNT02-008-J02 | TC-TNT02-008-P02 | ST-TNT02-008-BE-01, ST-TNT02-008-BE-03 |
| AC-US-TNT02-008-03 | AC-SEC-TNT02-38-01 | Given a Tenant Administrator, when they change a tenant id in the request to API-SET-09, then only their own tenant's data is changed. | TC-TNT02-008-S01 (security) | - | ST-TNT02-008-BE-03 |
| AC-US-TNT02-008-04 | AC-SEC-TNT02-38-02 | Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-SET-09, then the call is refused with the standard error and a security-log entry. | TC-TNT02-008-S02 (security) | - | ST-TNT02-008-BE-03 |
| {blue}AC-US-TNT02-008-05{/blue} | AC-SEC-TNT02-38-03 | {blue}Given the reason text of a change request holds markup, script or a very long text, when it is sent, then it is limited in length and stored and shown as plain text.{/blue} | TC-TNT02-008-S03 (security) | - | ST-TNT02-008-BE-01, ST-TNT02-008-BE-02 |
| AC-US-TNT02-008-06 | AC-SEC-TNT02-38-04 | Given a change request, when it is sent twice by a double click, then one request is stored. | TC-TNT02-008-S04 (security) | - | ST-TNT02-008-BE-01 |
| AC-US-TNT02-008-07 | AC-SEC-TNT02-38-05 | Given a change request is sent, when it is stored, then the audit log shows who, which limit, the new number and when. | TC-TNT02-008-S05 (security) | - | ST-TNT02-008-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-SET-09 | TC-TNT02-008-C09 | ST-TNT02-008-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| AuditWriter | ST-PLT01-012-BE-01 | ST-TNT02-008-BE-03 |
| BaseModel | ST-PLT01-001-BE-10 | ST-TNT02-008-BE-05 |
| StrictValidationPipe | ST-PLT01-002-BE-01 | ST-TNT02-008-BE-02 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TNT02-008-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TNT02-008-BE-06 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-TNT02-008-BE-03 |

## 4. Work order (test first)

Start with card ST-TNT02-008-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT02-008-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT02-008-BE-06 | supporting unit test | CreateLimitChangeRequestMigration: up, down |
| 2 | ST-TNT02-008-BE-05 | supporting unit test | LimitChangeRequest: (model, extends BaseModel) |
| 3 | ST-TNT02-008-BE-04 | supporting unit test | LimitChangeRequestRepository: save |
| 4 | ST-TNT02-008-BE-03 | TC-TNT02-008-J01, TC-TNT02-008-J02, TC-TNT02-008-S01, TC-TNT02-008-S02, TC-TNT02-008-S05 | LimitChangeRequestService: send |
| 5 | ST-TNT02-008-BE-02 | TC-TNT02-008-S03 | LimitChangeRequestDto: (request and result classes; reason up to a set length) |
| 6 | ST-TNT02-008-BE-01 | TC-TNT02-008-P01, TC-TNT02-008-P02, TC-TNT02-008-S03, TC-TNT02-008-S04, TC-TNT02-008-C09 | LimitChangeRequestController: send |

## 5. The sub-tasks

### ST-TNT02-008-BE-01 LimitChangeRequestController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/settings/limit-change-request.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/settings/limit-change-request.controller.spec.ts`. |
| Classes and methods | LimitChangeRequestController: send |
| What to do | **Call StrictValidationPipe** (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) for control A03; do not rebuild it.<br>**Call IdempotencyInterceptor** (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03) for control A04; do not rebuild it.<br>`send`:<br>1. Route: POST /api/admin/v1/settings/limit-change-requests (contract API-SET-09).<br>2. Refusals the contract names: 409 CONFLICT; 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | LimitChangeRequestDto (ST-TNT02-008-BE-02) |
| Test first | Cases TC-TNT02-008-C09, TC-TNT02-008-P01, TC-TNT02-008-P02, TC-TNT02-008-S03, TC-TNT02-008-S04. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/controllers/settings/limit-change-request.controller.ts` |
| OWASP | A01, A03, A04 · AC-SEC-TNT02-38-01; AC-SEC-TNT02-38-02; AC-SEC-TNT02-38-03; AC-SEC-TNT02-38-04 · The reason of a change request is limited in length and stored as plain text; A double click on Send makes one request; Also proved here, built in another card: AC-SEC-TNT02-38-01 A changed tenant id in the request has no effect: only the caller's tenant is read or changed (built in ST-TNT02-007-BE-01, Reuse TenantContext (LLD-EPIC-PLT-01)); AC-SEC-TNT02-38-02 A caller who is not a Tenant Administrator or Platform Administrator is refused and logged (built in ST-TNT02-007-BE-01, Reuse RouteGuard, RbacMatrix (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-008-C09, TC-TNT02-008-P01, TC-TNT02-008-P02, TC-TNT02-008-S03, TC-TNT02-008-S04). The security test TC-TNT02-008-S03 of AC-SEC-TNT02-38-03 passes, and `@owasp A03 AC-SEC-TNT02-38-03` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-TNT02-008-S04 of AC-SEC-TNT02-38-04 passes, and `@owasp A04 AC-SEC-TNT02-38-04` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-008-BE-02 LimitChangeRequestDto

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.ts` (new). Test file: `backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.spec.ts`. |
| Classes and methods | LimitChangeRequestDto: (request and result classes; reason up to a set length) |
| What to do | 1. LLD says: (request and result classes; reason up to a set length)<br>2. The fields of API-SET-09 (name, type, required, rule):<br>3. field Idempotency-Key (header) : string 16 to 64 : required yes : A new random value for each action; a repeat returns the first result with no second effect<br>4. field limit : assistantQuestions / languageModelCalls / speechMinutes : required yes : One of the tenant's limits<br>5. field requestedValue : whole number from 0 : required yes : Not in the contract file; the HF dialog asks 'New limit you need'<br>6. field reason : string 1 to 500 : required yes : Plain text<br>7. Reject any field that is not listed (StrictValidationPipe); keep plain-text rules for names and tokens. |
| Depends on | StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01) |
| Test first | Cases TC-TNT02-008-S03. Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-008-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-008-BE-03 LimitChangeRequestService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/limit-change-request.service.ts` (new). Test file: `backend/libs/tenants/src/services/limit-change-request.service.spec.ts`. |
| Classes and methods | LimitChangeRequestService: send |
| What to do | **Call AuditWriter** (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) for control A09; do not rebuild it.<br>`send`:<br>1. Tenant from TenantContext.requireTenant; role check by the route (Tenant Administrator or Platform Administrator).<br>2. Fields checked by the DTO: capability from the list, a whole number, reason limited in length and stored as plain text.<br>3. In one transaction: LimitChangeRequestRepository.save and AuditWriter.record (who, which limit, new number, when).<br>4. A repeat with the same Idempotency-Key returns the first answer, so one request is stored.<br>5. Answer 201. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); LimitChangeRequestRepository.save (ST-TNT02-008-BE-04); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01) |
| Test first | Cases TC-TNT02-008-J01, TC-TNT02-008-J02, TC-TNT02-008-S01, TC-TNT02-008-S02, TC-TNT02-008-S05. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/limit-change-request.service.ts` |
| OWASP | A09 · AC-SEC-TNT02-38-05 · A change request is audited with who, which limit, new number and when |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-TNT02-008. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT02-008-J01, TC-TNT02-008-J02, TC-TNT02-008-S01, TC-TNT02-008-S02, TC-TNT02-008-S05). The security test TC-TNT02-008-S05 of AC-SEC-TNT02-38-05 passes, and `@owasp A09 AC-SEC-TNT02-38-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-008-BE-04 LimitChangeRequestRepository

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/tenants/src/repositories/limit-change-request/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/tenants/src/repositories/limit-change-request/contract.spec.ts`. |
| Classes and methods | LimitChangeRequestRepository: save |
| What to do | `save`:<br>1. Query table limit_change_request through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, requested_by, capability, requested_amount, reason (limited length), created_at |
| Depends on | LimitChangeRequest (ST-TNT02-008-BE-05) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TNT02-008. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/repositories/limit-change-request/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-008-BE-05 LimitChangeRequest

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/models/limit-change-request.model.ts` (new). Test file: `backend/libs/tenants/src/models/limit-change-request.model.spec.ts`. |
| Classes and methods | LimitChangeRequest: (model, extends BaseModel) |
| What to do | 1. LLD says: (model, extends BaseModel)<br>2. Table limit_change_request: id, tenant_id, requested_by, capability, requested_amount, reason (limited length), created_at<br>3. Rule: T1 and row-level policy; reason shown as text |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TNT02-008. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/models/limit-change-request.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT02-008-BE-06 CreateLimitChangeRequestMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_limit_change_request.ts` (new). |
| Classes and methods | CreateLimitChangeRequestMigration: up, down |
| What to do | `up`:<br>1. Create table limit_change_request with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of limit_change_request: id, tenant_id, requested_by, capability, requested_amount, reason (limited length), created_at<br>`down`: Drop limit_change_request in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-TNT02-008. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_limit_change_request.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT02-008-BE-01 | AC-US-TNT02-008-01, AC-US-TNT02-008-02, {blue}AC-US-TNT02-008-05, AC-US-TNT02-008-06 | TC-TNT02-008-P01, TC-TNT02-008-P02, TC-TNT02-008-S03, TC-TNT02-008-S04, TC-TNT02-008-C09 | `backend/apps/admin-api/src/controllers/settings/limit-change-request.controller.ts` | section 6, slice 8 |
| ST-TNT02-008-BE-02 | {blue}AC-US-TNT02-008-05 | TC-TNT02-008-S03 | `backend/apps/admin-api/src/dtos/settings/limit-change-request.dto.ts` | section 6, slice 8 |
| ST-TNT02-008-BE-03 | AC-US-TNT02-008-01, AC-US-TNT02-008-02, AC-US-TNT02-008-03, AC-US-TNT02-008-04, AC-US-TNT02-008-07 | TC-TNT02-008-J01, TC-TNT02-008-J02, TC-TNT02-008-S01, TC-TNT02-008-S02, TC-TNT02-008-S05 | `backend/libs/tenants/src/services/limit-change-request.service.ts` | section 6, slice 8 |
| ST-TNT02-008-BE-04 | - | - | `backend/libs/tenants/src/repositories/limit-change-request/contract.ts` | section 6, slice 8 |
| ST-TNT02-008-BE-05 | - | - | `backend/libs/tenants/src/models/limit-change-request.model.ts` | section 6, slice 8 |
| ST-TNT02-008-BE-06 | - | - | `backend/migrations/YYYYMMDDHHmm_create_limit_change_request.ts` | section 6, slice 8 |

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
| TBD-TNT02-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-02-models-limits-metering-v0.1.md, the story and the pseudo-code. |
