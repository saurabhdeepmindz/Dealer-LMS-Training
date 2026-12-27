# Sub-tasks · US-TNT01-003 Platform administrator reads one tenant with its history (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TNT01-003** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TNT01-003 Platform administrator reads one tenant with its history (phase 1) |
| Epic | EPIC-TNT-01 (Tenant onboarding and lifecycle) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, slice 3; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 5 (3 security) |
| Contracts | API-PLT-03 |
| Items decided later (TBD) | TBD-TNT01-05 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TNT01-003-01 | AC-TNT01-44-01 | Given a tenant id, when a Platform Administrator calls API-PLT-03, then the answer gives company, short code, programme, region, language, primary contact, number of dealers and customers, the model set, this month's usage against the limit, and the history. | TC-TNT01-003-J01 | TC-TNT01-003-P01 | ST-TNT01-003-BE-01, ST-TNT01-003-BE-03 |
| AC-US-TNT01-003-02 | AC-TNT01-44-15 | Given any change of state, when the History table is read, then each row shows the change, when, who and why, newest first, and rows cannot be edited or removed. | TC-TNT01-003-J02 | TC-TNT01-003-P02 | ST-TNT01-003-BE-01, ST-TNT01-003-BE-03 |
| AC-US-TNT01-003-03 | AC-SEC-TNT01-44-01 | Given a caller who is not a Platform Administrator, when API-PLT-03 is called, then it is refused and logged. | TC-TNT01-003-S01 (security) | - | ST-TNT01-003-BE-01 |
| AC-US-TNT01-003-04 | AC-SEC-TNT01-44-08 | Given the history, when a past entry is changed or removed, then the change is detected. | TC-TNT01-003-S02 (security) | - | ST-TNT01-003-BE-04 |
| AC-US-TNT01-003-05 | AC-SEC-TNT01-44-09 | Given a tenant id of another path, when the page reads a tenant, then no cross-tenant read happens. | TC-TNT01-003-S03 (security) | - | ST-TNT01-003-BE-03 |

| Contract | Contract check | Card |
|---|---|---|
| API-PLT-03 | TC-TNT01-003-C03 | ST-TNT01-003-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| HmacSigner | ST-PLT01-004-BE-06 | ST-TNT01-003-BE-04 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-TNT01-003-BE-02 |
| SecurityEventEmitter | ST-PLT01-013-BE-01 | ST-TNT01-003-BE-03 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| TenantFootprintPort | ST-TNT01-001-BE-05 | ST-TNT01-003-BE-03 |
| TenantRepository | ST-TNT01-001-BE-07 | ST-TNT01-003-BE-03 |
| TenantHistoryRepository | ST-TNT01-002-BE-10 | ST-TNT01-003-BE-03, ST-TNT01-003-BE-04 |
| OffboardingRecordRepository | ST-TNT01-005-BE-05 | ST-TNT01-003-BE-03 |

## 4. Work order (test first)

Start with card ST-TNT01-003-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TNT01-003-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TNT01-003-BE-03 | TC-TNT01-003-J01, TC-TNT01-003-J02, TC-TNT01-003-S03 | TenantDetailService: read |
| 2 | ST-TNT01-003-BE-04 | TC-TNT01-003-S02 | TenantHistoryVerifier: verify |
| 3 | ST-TNT01-003-BE-02 | supporting unit test | TenantDetailTransformer: toResult |
| 4 | ST-TNT01-003-BE-01 | TC-TNT01-003-P01, TC-TNT01-003-P02, TC-TNT01-003-S01, TC-TNT01-003-C03 | TenantDetailController: read |

## 5. The sub-tasks

### ST-TNT01-003-BE-01 TenantDetailController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/admin-api/src/controllers/tenants/tenant-detail.controller.ts` (new). Test file: `backend/apps/admin-api/src/controllers/tenants/tenant-detail.controller.spec.ts`. |
| Classes and methods | TenantDetailController: read |
| What to do | **Call RouteGuard, RequirePermission** (LLD-EPIC-PLT-01) for control A01; do not rebuild it.<br>`read`:<br>1. Route: GET /api/admin/v1/platform/tenants/{tenantId} (contract API-PLT-03).<br>2. Refusals the contract names: 404 NOT_FOUND; 401 UNAUTHORIZED; 403 FORBIDDEN; 422 VALIDATION_FAILED; 429 RATE_LIMITED.<br>3. Call the service of the story; do no work here.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantDetailTransformer (ST-TNT01-003-BE-02) |
| Test first | Cases TC-TNT01-003-C03, TC-TNT01-003-P01, TC-TNT01-003-P02, TC-TNT01-003-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/controllers/tenants/tenant-detail.controller.ts` |
| OWASP | A01, A09 · AC-SEC-TNT01-44-01; AC-SEC-TNT01-44-09 · Only a Platform Administrator may read, suspend or offboard a tenant; others are refused and logged; Also proved here, built in another card: AC-SEC-TNT01-44-09 Every suspend, reactivate and offboard is audited with who, what, when, reason and result (built in ST-TNT01-005-BE-03, Reuse AuditWriter (LLD-EPIC-PLT-01)) |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-003-C03, TC-TNT01-003-P01, TC-TNT01-003-P02, TC-TNT01-003-S01). The security test TC-TNT01-003-S01 of AC-SEC-TNT01-44-01 passes, and `@owasp A01 AC-SEC-TNT01-44-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-003-BE-02 TenantDetailTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/apps/admin-api/src/transformer/tenant-detail.transformer.ts` (new). Test file: `backend/apps/admin-api/src/transformer/tenant-detail.transformer.spec.ts`. |
| Classes and methods | TenantDetailTransformer: toResult |
| What to do | `toResult`:<br>1. Return only what the contract answers: 200 {data:{tenantId, companyName, shortCode, programmeName, region, defaultLanguage, createdAt, primaryContact:{name, email}, dealers, customers, state, modelSet:{mode, summary}, usage:{assistantQuestions:{used, limit}}, history:[{when, change, by, reason}]}} (suggested shape)<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-TNT01-003. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-detail.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-003-BE-03 TenantDetailService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/tenants/src/services/tenant-detail.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-detail.service.spec.ts`. |
| Classes and methods | TenantDetailService: read |
| What to do | `read`:<br>1. TenantRepository.findById (standard not-found otherwise).<br>2. TenantFootprintPort.countsFor for dealers and customers.<br>3. TenantModelMappingService.read and UsageReportService.forTenant (EPIC-TNT-02, same library) for the model summary and the usage summary.<br>4. OffboardingRecordRepository.find for deletionDueOn.<br>5. TenantHistoryRepository.listNewestFirst, then TenantHistoryVerifier.verify; on a broken chain the answer carries historyIntact: false and a security event is emitted. |
| Depends on | TenantRepository.findById (ST-TNT01-001-BE-07); TenantFootprintPort.countsFor (ST-TNT01-001-BE-05); TenantModelMappingService.read (owner epic or framework; use the stand-in port until it exists); UsageReportService.forTenant (owner epic or framework; use the stand-in port until it exists); OffboardingRecordRepository.find (ST-TNT01-005-BE-05); TenantHistoryVerifier.verify (ST-TNT01-003-BE-04); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01); TenantHistoryRepository.listNewestFirst (ST-TNT01-002-BE-10) |
| Test first | Cases TC-TNT01-003-J01, TC-TNT01-003-J02, TC-TNT01-003-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-detail.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-003-J01, TC-TNT01-003-J02, TC-TNT01-003-S03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TNT01-003-BE-04 TenantHistoryVerifier

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/tenants/src/services/tenant-history-verifier.service.ts` (new). Test file: `backend/libs/tenants/src/services/tenant-history-verifier.service.spec.ts`. |
| Classes and methods | TenantHistoryVerifier: verify |
| What to do | **New control A08, built here:** A changed or removed history entry is detected.<br>`verify`: Walk the chain from the first row: recompute each hash with HmacSigner.verify over the previous hash and the row; the first mismatch is a changed or removed entry. |
| Depends on | HmacSigner.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); TenantHistoryRepository.listNewestFirst (ST-TNT01-002-BE-10) |
| Test first | Cases TC-TNT01-003-S02. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-history-verifier.service.ts` |
| OWASP | A08 · AC-SEC-TNT01-44-08 · A changed or removed history entry is detected |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TNT01-003-S02). The security test TC-TNT01-003-S02 of AC-SEC-TNT01-44-08 passes, and `@owasp A08 AC-SEC-TNT01-44-08` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TNT01-003-BE-01 | AC-US-TNT01-003-01, AC-US-TNT01-003-02, AC-US-TNT01-003-03 | TC-TNT01-003-P01, TC-TNT01-003-P02, TC-TNT01-003-S01, TC-TNT01-003-C03 | `backend/apps/admin-api/src/controllers/tenants/tenant-detail.controller.ts` | section 6, slice 3 |
| ST-TNT01-003-BE-02 | - | - | `backend/apps/admin-api/src/transformer/tenant-detail.transformer.ts` | section 6, slice 3 |
| ST-TNT01-003-BE-03 | AC-US-TNT01-003-01, AC-US-TNT01-003-02, AC-US-TNT01-003-05 | TC-TNT01-003-J01, TC-TNT01-003-J02, TC-TNT01-003-S03 | `backend/libs/tenants/src/services/tenant-detail.service.ts` | section 6, slice 3 |
| ST-TNT01-003-BE-04 | AC-US-TNT01-003-04 | TC-TNT01-003-S02 | `backend/libs/tenants/src/services/tenant-history-verifier.service.ts` | section 6, slice 3 |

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
| TBD-TNT01-05 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md, the story and the pseudo-code. |
