# Sub-tasks · US-TEN02-007 Platform registers a kiosk against its dealer (phase 1)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-TEN02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-TEN02-007 Platform registers a kiosk against its dealer (phase 1) |
| Epic | EPIC-TEN-02 (Dealers, QR codes and access channels) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 4 |
| Acceptance criteria | 1 (0 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-TEN02-06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-TEN02-007-01 | AC-TEN02-X-09 | Given a kiosk is set up for a dealer, when it is registered against that dealer, then the dealer's customers and figures are linked to it. The contract has no operation for this yet; see open point P-3. | TC-TEN02-007-J01 | TC-TEN02-007-P01 | ST-TEN02-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-TEN02-007-BE-02, ST-TEN02-007-BE-03 |
| TenantContext | ST-PLT01-001-BE-09 | ST-TEN02-007-BE-03, ST-TEN02-007-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-TEN02-007-BE-01 |

## 4. Work order (test first)

Start with card ST-TEN02-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-TEN02-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-TEN02-007-BE-01 | TC-TEN02-007-J01, TC-TEN02-007-P01 | CreateKioskMigration: up, down |
| 2 | ST-TEN02-007-BE-02 | supporting unit test | KioskModel: (table model) |
| 3 | ST-TEN02-007-BE-03 | supporting unit test | KioskRepository: findByKey, insertIfNew |
| 4 | ST-TEN02-007-BE-04 | supporting unit test | KioskRegistrationService: registerOnce |

## 5. The sub-tasks

### ST-TEN02-007-BE-01 CreateKioskMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/migrations/YYYYMMDDHHmm_create_kiosk.ts` (new). |
| Classes and methods | CreateKioskMigration: up, down |
| What to do | `up`: Create table kiosk_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop kiosk_model in reverse order of creation (policy first, then table).<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Cases TC-TEN02-007-J01, TC-TEN02-007-P01. Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_kiosk.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-TEN02-007-J01, TC-TEN02-007-P01). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-007-BE-02 KioskModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/models/kiosk.model.ts` (new). Test file: `backend/libs/dealers/src/models/kiosk.model.spec.ts`. |
| Classes and methods | KioskModel: (table model) |
| What to do | 1. LLD says: (table model)<br>2. Describe the record of this class; extend BaseModel so that every read goes through forTenant. |
| Depends on | BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-TEN02-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/models/kiosk.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-007-BE-03 KioskRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/dealers/src/repositories/kiosk/` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/dealers/src/repositories/kiosk/.spec.ts`. |
| Classes and methods | KioskRepository: findByKey, insertIfNew |
| What to do | `findByKey`:<br>1. Read table kiosk by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, kiosk key, first seen time<br>`insertIfNew`:<br>1. Insert the row(s) for table kiosk; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, dealer_id, kiosk key, first seen time |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-TEN02-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/repositories/kiosk/` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-TEN02-007-BE-04 KioskRegistrationService

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/dealers/src/services/kiosk-registration.service.ts` (new). Test file: `backend/libs/dealers/src/services/kiosk-registration.service.spec.ts`. |
| Classes and methods | KioskRegistrationService: registerOnce |
| What to do | `registerOnce`: Take the dealer from the verified token (never from a field); create the kiosk row if the key is new, do nothing if it exists (idempotent by the unique key); no audit entry (no security criterion; point P-6: the overlap with the kiosk step of API-AUTH-09 is for the owner) |
| Depends on | KioskRepository.findByKey (ST-TEN02-007-BE-03); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-TEN02-007. |
| Pseudo-code | `docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/services/kiosk-registration.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-TEN02-007-BE-01 | AC-US-TEN02-007-01 | TC-TEN02-007-J01, TC-TEN02-007-P01 | `backend/migrations/YYYYMMDDHHmm_create_kiosk.ts` | section 6, slice 7 |
| ST-TEN02-007-BE-02 | - | - | `backend/libs/dealers/src/models/kiosk.model.ts` | section 6, slice 7 |
| ST-TEN02-007-BE-03 | - | - | `backend/libs/dealers/src/repositories/kiosk/` | section 6, slice 7 |
| ST-TEN02-007-BE-04 | - | - | `backend/libs/dealers/src/services/kiosk-registration.service.ts` | section 6, slice 7 |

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
| TBD-TEN02-06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md, the story and the pseudo-code. |
