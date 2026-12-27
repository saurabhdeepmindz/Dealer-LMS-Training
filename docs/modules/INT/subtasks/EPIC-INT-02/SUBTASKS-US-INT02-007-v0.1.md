# Sub-tasks · US-INT02-007 Tenant Administrator gets the default file layout and may use its own (Later phase)

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-INT02-007** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-INT02-007 Tenant Administrator gets the default file layout and may use its own (Later phase) |
| Epic | EPIC-INT-02 (Connector framework and customer ID file import) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, slice 7; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 8 |
| Acceptance criteria | 4 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-INT02-C05, TBD-INT02-C06 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-INT02-007-01 | AC-INT02-X-36 | Given a Tenant Administrator who has no layout of their own, when they choose Layout, then the default layout is offered, it is the one given to the tenant as a template with the named columns, and the file can be sent in it as is. | TC-INT02-007-J01 | TC-INT02-007-P01 | ST-INT02-007-BE-01, ST-INT02-007-BE-03 |
| AC-US-INT02-007-02 | AC-INT02-X-37 | Given the tenant has its own layout, when it is chosen for an import, then the file is read by that layout and a file that does not follow it is refused; the choice of layout applies to that tenant only. | TC-INT02-007-J02 | TC-INT02-007-P02 | ST-INT02-007-BE-01, ST-INT02-007-BE-03 |
| AC-US-INT02-007-03 | AC-INT02-X-38 | Given the default layout, when it is read, then the default file format is CSV with one header row (HLD v3 I04, to confirm: Q-006). | TC-INT02-007-J03 | TC-INT02-007-P03 | ST-INT02-007-BE-01, ST-INT02-007-BE-03 |
| AC-US-INT02-007-04 | AC-SEC-INT02-X-10 | Given a request that sends connector settings or a file layout with a wrong type, length, format or range in a field, when it is sent, then it is refused with the standard error naming the field and nothing is saved. | TC-INT02-007-S01 (security) | - | ST-INT02-007-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-INT02-C05 | TC-INT02-007-C05 | ST-INT02-007-BE-01 |
| TBD-INT02-C06 | TC-INT02-007-C06 | ST-INT02-007-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-INT02-007-BE-06 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-INT02-007-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-INT02-007-BE-06 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-INT02-007-BE-07 |
| ValidationFailedException | ST-PLT01-002-BE-07 | ST-INT02-007-BE-04 |

## 4. Work order (test first)

Start with card ST-INT02-007-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-INT02-007-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-INT02-007-BE-07 | supporting unit test | CreateCustomerFileLayoutMigration: up, down |
| 2 | ST-INT02-007-BE-05 | supporting unit test | CustomerFileLayout: (model) |
| 3 | ST-INT02-007-BE-04 | supporting unit test | LayoutSchemaPolicy: validate |
| 4 | ST-INT02-007-BE-06 | supporting unit test | CustomerFileLayoutRepository: findByTenant, upsert |
| 5 | ST-INT02-007-BE-03 | TC-INT02-007-J01, TC-INT02-007-J02, TC-INT02-007-J03 | CustomerFileLayouts: defaultLayout, forTenant, save |
| 6 | ST-INT02-007-BE-02 | supporting unit test | SaveLayoutDto: schema |
| 7 | ST-INT02-007-BE-01 | TC-INT02-007-P01, TC-INT02-007-P02, TC-INT02-007-P03, TC-INT02-007-S01, TC-INT02-007-C05, TC-INT02-007-C06 | CustomerImportLayoutController: read, save |
| 8 | ST-INT02-007-BE-08 | supporting unit test | DefaultLayoutTemplate: read |

## 5. The sub-tasks

### ST-INT02-007-BE-01 CustomerImportLayoutController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/integrations/customer-import-layout.controller.ts` (RouteGuard, RequirePermission, IdempotencyInterceptor). Test file: `apps/admin-api/src/controllers/integrations/customer-import-layout.controller.spec.ts`. |
| Classes and methods | CustomerImportLayoutController: read, save |
| What to do | `read`:<br>1. Route needs integrations.import.manage (RequirePermission); only the Tenant Administrator passes.<br>2. Call CustomerFileLayouts.forTenant; return the layout, or the default template, with its named columns.<br>`save`:<br>1. Same permission; validate the body with SaveLayoutDto and take the Idempotency-Key.<br>2. Call CustomerFileLayouts.save; return the saved layout.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); CustomerFileLayouts.forTenant (ST-INT02-007-BE-03); SaveLayoutDto (ST-INT02-007-BE-02) |
| Test first | Cases TC-INT02-007-C05, TC-INT02-007-C06, TC-INT02-007-P01, TC-INT02-007-P02, TC-INT02-007-P03, TC-INT02-007-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/controllers/integrations/customer-import-layout.controller.ts` |
| OWASP | A03 · AC-SEC-INT02-X-10 · Settings and layouts with a wrong type, length, format or range are refused naming the field |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-007-C05, TC-INT02-007-C06, TC-INT02-007-P01, TC-INT02-007-P02, TC-INT02-007-P03, TC-INT02-007-S01). The security test TC-INT02-007-S01 of AC-SEC-INT02-X-10 passes, and `@owasp A03 AC-SEC-INT02-X-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-02 SaveLayoutDto

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/dtos/integrations/save-layout.dto.ts` (StrictValidationPipe). Test file: `apps/admin-api/src/dtos/integrations/save-layout.dto.spec.ts`. |
| Classes and methods | SaveLayoutDto: schema |
| What to do | `schema`:<br>1. columns: a list of column definitions, each with name, header (text of at most 60 characters), type (text, phone, id), maximum length and required.<br>2. The five fields Customer ID, name, phone number, vehicle model and dealer must each appear once; format is csv (to confirm, Q-006).<br>3. Unknown fields are refused. |
| Depends on | none (can start at once) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/apps/admin-api/src/dtos/integrations/save-layout.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-03 CustomerFileLayouts

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/services/customer-file-layouts.service.ts` (TenantContext). Test file: `libs/integrations/src/services/customer-file-layouts.service.spec.ts`. |
| Classes and methods | CustomerFileLayouts: defaultLayout, forTenant, save |
| What to do | `defaultLayout`: Return the default template: the five named columns in the order Customer ID, name, phone number, vehicle model, dealer; csv with one header row (to confirm, Q-006).<br>`forTenant`: Return the tenant's own layout (read through the repository with the tenant filter) or the default template when none.<br>`save`:<br>1. Check the layout with LayoutSchemaPolicy.validate; refuse naming the failed field.<br>2. Upsert the tenant's layout (one per tenant) and write the audit entry. |
| Depends on | CustomerFileLayoutRepository.findByTenant (ST-INT02-007-BE-06); DefaultLayoutTemplate.read (ST-INT02-007-BE-08); LayoutSchemaPolicy.validate (ST-INT02-007-BE-04) |
| Test first | Cases TC-INT02-007-J01, TC-INT02-007-J02, TC-INT02-007-J03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/customer-file-layouts.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-INT02-007-J01, TC-INT02-007-J02, TC-INT02-007-J03). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-04 LayoutSchemaPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/policies/layout-schema.policy.ts` (ValidationFailedException). Test file: `libs/integrations/src/policies/layout-schema.policy.spec.ts`. |
| Classes and methods | LayoutSchemaPolicy: validate |
| What to do | `validate`:<br>1. Each column has a name, a header text and a required flag.<br>2. The five required fields (Customer ID, name, phone number, vehicle model, dealer) are present, the types and lengths are right and no column maps to progress, result, certificate, consent or language.<br>3. Collect every broken field into ValidationFailedException; save nothing. |
| Depends on | ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/layout-schema.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-05 CustomerFileLayout

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/integrations/src/models/customer-file-layout.model.ts` (BaseModel). Test file: `libs/integrations/src/models/customer-file-layout.model.spec.ts`. |
| Classes and methods | CustomerFileLayout: (model) |
| What to do | 1. Table customer_file_layout: id, tenant_id, columns (json: name, header, required), format, updated_at<br>2. Rule: One own layout per tenant; the default is the template file, not a row |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/models/customer-file-layout.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-06 CustomerFileLayoutRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/integrations/src/repositories/customer-file-layout/contract.ts` (-) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/integrations/src/repositories/customer-file-layout/contract.spec.ts`. |
| Classes and methods | CustomerFileLayoutRepository: findByTenant, upsert |
| What to do | `findByTenant`:<br>1. Read table customer_file_layout by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, columns (json: name, header, required), format, updated_at<br>`upsert`:<br>1. Insert or update the row of table customer_file_layout by its unique key in one statement; tenant_id comes from TenantContext; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, columns (json: name, header, required), format, updated_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); CustomerFileLayout (ST-INT02-007-BE-05) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/repositories/customer-file-layout/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-07 CreateCustomerFileLayoutMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `migrations/YYYYMMDDHHmm_create_customer_file_layout.ts` (TenantPolicyBuilder). |
| Classes and methods | CreateCustomerFileLayoutMigration: up, down |
| What to do | `up`:<br>1. Create table customer_file_layout with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of customer_file_layout: id, tenant_id, columns (json: name, header, required), format, updated_at<br>`down`: Drop customer_file_layout in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/migrations/YYYYMMDDHHmm_create_customer_file_layout.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-INT02-007-BE-08 DefaultLayoutTemplate

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `resources/customer-import/default-layout.csv` (-). Test file: `resources/customer-import/default-layout.spec.ts`. |
| Classes and methods | DefaultLayoutTemplate: read |
| What to do | `read`: Return the header row 'Customer ID,Name,Phone number,Vehicle model,Dealer' and one example row with fake values. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the file. No case id of its own: it carries US-INT02-007. |
| Pseudo-code | `docs/modules/INT/lld/EPIC-INT-02/pseudo-code/resources/customer-import/default-layout.csv` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-INT02-007-BE-01 | AC-US-INT02-007-01, AC-US-INT02-007-02, AC-US-INT02-007-03, AC-US-INT02-007-04 | TC-INT02-007-P01, TC-INT02-007-P02, TC-INT02-007-P03, TC-INT02-007-S01, TC-INT02-007-C05, TC-INT02-007-C06 | `apps/admin-api/src/controllers/integrations/customer-import-layout.controller.ts` | section 6, slice 7 |
| ST-INT02-007-BE-02 | - | - | `apps/admin-api/src/dtos/integrations/save-layout.dto.ts` | section 6, slice 7 |
| ST-INT02-007-BE-03 | AC-US-INT02-007-01, AC-US-INT02-007-02, AC-US-INT02-007-03 | TC-INT02-007-J01, TC-INT02-007-J02, TC-INT02-007-J03 | `libs/integrations/src/services/customer-file-layouts.service.ts` | section 6, slice 7 |
| ST-INT02-007-BE-04 | - | - | `libs/integrations/src/policies/layout-schema.policy.ts` | section 6, slice 7 |
| ST-INT02-007-BE-05 | - | - | `libs/integrations/src/models/customer-file-layout.model.ts` | section 6, slice 7 |
| ST-INT02-007-BE-06 | - | - | `libs/integrations/src/repositories/customer-file-layout/contract.ts` | section 6, slice 7 |
| ST-INT02-007-BE-07 | - | - | `migrations/YYYYMMDDHHmm_create_customer_file_layout.ts` | section 6, slice 7 |
| ST-INT02-007-BE-08 | - | - | `resources/customer-import/default-layout.csv` | section 6, slice 7 |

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
| TBD-INT02-C05/TBD-INT02-C06 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md, the story and the pseudo-code. |
