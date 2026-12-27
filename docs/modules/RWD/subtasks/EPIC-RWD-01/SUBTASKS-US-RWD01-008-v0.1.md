# Sub-tasks · US-RWD01-008 Platform stores a points credit and shows its status

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-008** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-008 Platform stores a points credit and shows its status |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 8; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 6 (2 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-13 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-008-01 | AC-RWD01-X-42 | Given a customer earns a tier whose reward type is points, when the platform grants it, then one credit request for the customer's account in the tenant's loyalty programme is stored in the same transaction and sent through the connector. | TC-RWD01-008-J01 | TC-RWD01-008-P01 | ST-RWD01-008-BE-01, ST-RWD01-008-BE-07 |
| AC-US-RWD01-008-02 | AC-RWD01-X-43 | Given a tenant without a loyalty connector, when a points tier is earned, then the credit is held as pending, not lost, and the missing connector is reported to the Tenant Administrator. | TC-RWD01-008-J02 | TC-RWD01-008-P02 | ST-RWD01-008-BE-01, ST-RWD01-008-BE-07 |
| AC-US-RWD01-008-03 | AC-RWD01-X-46 | Given the loyalty system fails or is slow, when the credit is sent, then the call times out, the credit stays pending and the customer sees that it is on its way. | TC-RWD01-008-J03 | TC-RWD01-008-P03 | ST-RWD01-008-BE-01, ST-RWD01-008-BE-07 |
| AC-US-RWD01-008-04 | AC-RWD01-X-49 | Given a credit marked done, when the tier event arrives again, then no second credit is created. | TC-RWD01-008-J04 | TC-RWD01-008-P04 | ST-RWD01-008-BE-01, ST-RWD01-008-BE-07 |
| AC-US-RWD01-008-05 | AC-SEC-RWD01-X-10 | Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | TC-RWD01-008-S01 (security) | - | ST-RWD01-008-BE-07 |
| AC-US-RWD01-008-06 | AC-SEC-RWD01-X-17 | Given a response or log line for a credit, when it is produced, then it carries no phone number or loyalty identifier beyond what the actor needs. | TC-RWD01-008-S02 (security) | - | ST-RWD01-008-BE-07 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-13 | TC-RWD01-008-C13 | ST-RWD01-008-BE-07 |
| TBD-RWD01-14 | TC-RWD01-008-C14 | ST-RWD01-008-BE-07 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| HmacSigner | ST-PLT01-004-BE-06 | ST-RWD01-008-BE-01, ST-RWD01-008-BE-02 |
| LogMasker | ST-PLT01-011-BE-02 | ST-RWD01-008-BE-01 |
| OutboxWriter | ST-PLT01-006-BE-02 | ST-RWD01-008-BE-01 |
| RequirePermission | ST-PLT01-001-BE-06 | ST-RWD01-008-BE-07 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-RWD01-008-BE-07 |
| SortFilterWhitelist | ST-PLT01-002-BE-02 | ST-RWD01-008-BE-08 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-008-BE-04 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-008-BE-11 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| PointsCreditRetryService | ST-RWD01-009-BE-01 | ST-RWD01-008-BE-01 |

## 4. Work order (test first)

Start with card ST-RWD01-008-BE-07: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-008-BE-07 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-008-BE-11 | supporting unit test | CreatePointsCreditMigration: up, down |
| 2 | ST-RWD01-008-BE-03 | supporting unit test | PointsCreditModel: (table points_credit, extends BaseModel) |
| 3 | ST-RWD01-008-BE-10 | supporting unit test | DuplicateCreditException: toBody |
| 4 | ST-RWD01-008-BE-05 | supporting unit test | ConnectorSettingsReaderPort: read |
| 5 | ST-RWD01-008-BE-06 | supporting unit test | InMemoryConnectorSettingsReader: seed, read |
| 6 | ST-RWD01-008-BE-04 | supporting unit test | PointsCreditRepository: insertIfAbsent, findDue, markDone, markFailed, statusFor, listStatus |
| 7 | ST-RWD01-008-BE-01 | TC-RWD01-008-J01, TC-RWD01-008-J02, TC-RWD01-008-J03, TC-RWD01-008-J04 | LoyaltyCreditService: queueCredit, statusList |
| 8 | ST-RWD01-008-BE-02 | supporting unit test | CreditKeyBuilder: build |
| 9 | ST-RWD01-008-BE-08 | supporting unit test | CreditStatusQueryDto: rules |
| 10 | ST-RWD01-008-BE-09 | supporting unit test | CreditStatusTransformer: toBody |
| 11 | ST-RWD01-008-BE-07 | TC-RWD01-008-P01, TC-RWD01-008-P02, TC-RWD01-008-P03, TC-RWD01-008-P04, TC-RWD01-008-S01, TC-RWD01-008-S02, TC-RWD01-008-C13, TC-RWD01-008-C14 | CreditStatusController: list |
| 12 | ST-RWD01-008-BE-12 | supporting unit test | CreditQueueSpec: assertStoredBeforeCall, assertRepeatNoSecondCredit, assertStatusHasNoPersonalData |

## 5. The sub-tasks

### ST-RWD01-008-BE-01 LoyaltyCreditService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/loyalty-credit.service.ts` (new). Test file: `libs/rewards/src/services/loyalty-credit.service.spec.ts`. |
| Classes and methods | LoyaltyCreditService: queueCredit, statusList |
| What to do | `queueCredit`:<br>1. Called inside the grant transaction (slice 2).<br>2. CreditKeyBuilder.build(tenant, customer, tier): a fixed key per customer and tier (HmacSigner.sign over the three values).<br>3. PointsCreditRepository.insertIfAbsent(status pending, key): on a repeat the first credit is returned and nothing changes.<br>4. If the tenant has no connector (ConnectorSettingsReaderPort.read finds none) the credit stays pending and a notice for the Tenant Administrator is added with OutboxWriter.add.<br>5. Otherwise nothing is sent here: PointsCreditRetryService sends (slice 9). The key is stored before any call is made.<br>`statusList`: Return credit rows for the Tenant Administrator with status, tries and time only. CreditStatusTransformer never carries the phone number or the full loyalty identifier; LogMasker.mask covers the log line. |
| Depends on | CreditKeyBuilder.build (ST-RWD01-008-BE-02); PointsCreditRepository.insertIfAbsent (ST-RWD01-008-BE-04); ConnectorSettingsReaderPort.read (ST-RWD01-008-BE-05); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06); PointsCreditRetryService (ST-RWD01-009-BE-01); CreditStatusTransformer (ST-RWD01-008-BE-09) |
| Test first | Cases TC-RWD01-008-J01, TC-RWD01-008-J02, TC-RWD01-008-J03, TC-RWD01-008-J04. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/loyalty-credit.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-008-J01, TC-RWD01-008-J02, TC-RWD01-008-J03, TC-RWD01-008-J04). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-02 CreditKeyBuilder

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/services/credit-key-builder.service.ts` (new). Test file: `libs/rewards/src/services/credit-key-builder.service.spec.ts`. |
| Classes and methods | CreditKeyBuilder: build |
| What to do | `build`:<br>1. Join tenant id, customer id and tier into the key, in this order, with a fixed separator.<br>2. Hash the joined text with HmacSigner.sign so that the key carries no personal value and is the same for every repeat of the same grant.<br>3. Return the key; it is stored before any call to the loyalty programme and never regenerated. |
| Depends on | HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/credit-key-builder.service.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-03 PointsCreditModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/points-credit.model.ts` (new). Test file: `libs/rewards/src/models/points-credit.model.spec.ts`. |
| Classes and methods | PointsCreditModel: (table points_credit, extends BaseModel) |
| What to do | 1. Table points_credit: id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at<br>2. Rule: Unique on credit key; the status has no personal data |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/points-credit.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-04 PointsCreditRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/repositories/points-credit/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/points-credit/contract.spec.ts`. |
| Classes and methods | PointsCreditRepository: insertIfAbsent, findDue, markDone, markFailed, statusFor, listStatus |
| What to do | `insertIfAbsent`:<br>1. Insert the row of table points_credit only when its unique key is not there yet (one statement, ON CONFLICT DO NOTHING); tenant_id comes from TenantContext.<br>2. Say whether a row was added; when not, return the row that exists, so that a repeat has no second effect.<br>3. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at<br>`findDue`:<br>1. Read the credits of table points_credit with status pending and next_try_at at or before now, oldest first, at most one batch (suggested size 100); the job holds the credit key, it never creates one.<br>2. The tenant filter stays on: the job runs once per tenant through TenantContext.run.<br>`markDone`:<br>1. Change table points_credit with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at<br>`markFailed`:<br>1. Change table points_credit with one conditional update (the WHERE clause holds the expected state), so that two callers at the same moment cannot both win; say how many rows changed.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at<br>`statusFor`: Read the status, tries and next_try_at of the credit of one customer and tier; return nothing when there is none.<br>`listStatus`:<br>1. List rows of table points_credit for the tenant (and the dealer where the caller is a dealer); sort and filter names are checked against the whitelist before they reach the query; return one page and the total.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at |
| Depends on | TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/points-credit/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-05 ConnectorSettingsReaderPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/ports/connector-settings-reader.port.ts` (new). Test file: `libs/rewards/src/ports/connector-settings-reader.port.spec.ts`. |
| Classes and methods | ConnectorSettingsReaderPort: read |
| What to do | 1. Input: tenantId and the connector kind loyalty. Answer: address, key name and adapter name of the tenant, or nothing when none is saved.<br>2. The answer never holds the key itself, only its name in the secrets store. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/connector-settings-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-06 InMemoryConnectorSettingsReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/ports/connector-settings-reader.fakes.ts` (new). Test file: `libs/rewards/src/ports/connector-settings-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryConnectorSettingsReader: seed, read |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`read`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/connector-settings-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-07 CreditStatusController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/admin-api/src/controllers/rewards/credit-status.controller.ts` (new). Test file: `apps/admin-api/src/controllers/rewards/credit-status.controller.spec.ts`. |
| Classes and methods | CreditStatusController: list |
| What to do | `list`:<br>1. Route needs rewards.credits.read (RequirePermission); RouteGuard refuses any other role.<br>2. Validate the query with CreditStatusQueryDto; call LoyaltyCreditService.statusList for the tenant of the session.<br>3. Return the list through CreditStatusTransformer.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CreditStatusQueryDto (ST-RWD01-008-BE-08); LoyaltyCreditService.statusList (ST-RWD01-008-BE-01); CreditStatusTransformer (ST-RWD01-008-BE-09) |
| Test first | Cases TC-RWD01-008-C13, TC-RWD01-008-C14, TC-RWD01-008-P01, TC-RWD01-008-P02, TC-RWD01-008-P03, TC-RWD01-008-P04, TC-RWD01-008-S01, TC-RWD01-008-S02. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/credit-status.controller.ts` |
| OWASP | A02, A04 · AC-SEC-RWD01-X-10; AC-SEC-RWD01-X-17 · None of them is kept; a tier is never granted without its coupon or credit request; It carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked |
| Identifiers in the path | Not applicable: the route has no identifier in its path (its values travel in the query or the body and are checked by the DTO). The route stays on the route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-008-C13, TC-RWD01-008-C14, TC-RWD01-008-P01, TC-RWD01-008-P02, TC-RWD01-008-P03, TC-RWD01-008-P04, TC-RWD01-008-S01, TC-RWD01-008-S02). The security test TC-RWD01-008-S01 of AC-SEC-RWD01-X-10 passes, and `@owasp A04 AC-SEC-RWD01-X-10` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-RWD01-008-S02 of AC-SEC-RWD01-X-17 passes, and `@owasp A02 AC-SEC-RWD01-X-17` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-08 CreditStatusQueryDto

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/dtos/rewards/credit-status-query.dto.ts` (new). Test file: `apps/admin-api/src/dtos/rewards/credit-status-query.dto.spec.ts`. |
| Classes and methods | CreditStatusQueryDto: rules |
| What to do | `rules`:<br>1. status: pending, done or failed (SortFilterWhitelist); any other word is refused 422.<br>2. page and pageSize: whole numbers, pageSize at most 50 (suggested). |
| Depends on | SortFilterWhitelist (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02) |
| Test first | Unit test: each field accepts the good value and refuses the bad one by name; unknown fields are refused. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/credit-status-query.dto.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-09 CreditStatusTransformer

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `apps/admin-api/src/transformer/credit-status.transformer.ts` (new). Test file: `apps/admin-api/src/transformer/credit-status.transformer.spec.ts`. |
| Classes and methods | CreditStatusTransformer: toBody |
| What to do | `toBody`:<br>1. Return tier, points, status, tries, lastTryAt and nextTryAt for each credit; a customer reference (first name and last two digits of the id) only.<br>2. Never return the phone number, the full loyalty identifier or the credit key. |
| Depends on | none (can start at once) |
| Test first | Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/credit-status.transformer.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-10 DuplicateCreditException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/duplicate-credit.exception.ts` (new). Test file: `libs/rewards/src/errors/duplicate-credit.exception.spec.ts`. |
| Classes and methods | DuplicateCreditException: toBody |
| What to do | `toBody`:<br>1. Raised when: Credit key exists. What the caller gets: Return the first credit.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/duplicate-credit.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-11 CreatePointsCreditMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_points_credit.ts` (new). |
| Classes and methods | CreatePointsCreditMigration: up, down |
| What to do | `up`: Create table points_credit_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop points_credit_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_points_credit.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-008-BE-12 CreditQueueSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/credit-queue.spec.ts` (new). Test file: `tests/api/credit-queue.spec.spec.ts`. |
| Classes and methods | CreditQueueSpec: assertStoredBeforeCall, assertRepeatNoSecondCredit, assertStatusHasNoPersonalData |
| What to do | `assertStoredBeforeCall`:<br>1. Make the loyalty stand-in fail (failNext) and call queueCredit.<br>2. Expect one points_credit row with status pending and its key, although the call failed.<br>`assertRepeatNoSecondCredit`:<br>1. Call queueCredit twice for the same customer and tier.<br>2. Expect one row; the second call returns the first (DuplicateCreditException is handled inside the service).<br>`assertStatusHasNoPersonalData`:<br>1. Read the status list for a tenant with credits.<br>2. Expect no phone number, loyalty identifier or credit key in the answer. |
| Depends on | DuplicateCreditException (ST-RWD01-008-BE-10) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-008. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/credit-queue.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-008-BE-01 | AC-US-RWD01-008-01, AC-US-RWD01-008-02, AC-US-RWD01-008-03, AC-US-RWD01-008-04 | TC-RWD01-008-J01, TC-RWD01-008-J02, TC-RWD01-008-J03, TC-RWD01-008-J04 | `libs/rewards/src/services/loyalty-credit.service.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-02 | - | - | `libs/rewards/src/services/credit-key-builder.service.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-03 | - | - | `libs/rewards/src/models/points-credit.model.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-04 | - | - | `libs/rewards/src/repositories/points-credit/contract.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-05 | - | - | `libs/rewards/src/ports/connector-settings-reader.port.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-06 | - | - | `libs/rewards/src/ports/connector-settings-reader.fakes.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-07 | AC-US-RWD01-008-01, AC-US-RWD01-008-02, AC-US-RWD01-008-03, AC-US-RWD01-008-04, AC-US-RWD01-008-05, AC-US-RWD01-008-06 | TC-RWD01-008-P01, TC-RWD01-008-P02, TC-RWD01-008-P03, TC-RWD01-008-P04, TC-RWD01-008-S01, TC-RWD01-008-S02, TC-RWD01-008-C13, TC-RWD01-008-C14 | `apps/admin-api/src/controllers/rewards/credit-status.controller.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-08 | - | - | `apps/admin-api/src/dtos/rewards/credit-status-query.dto.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-09 | - | - | `apps/admin-api/src/transformer/credit-status.transformer.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-10 | - | - | `libs/rewards/src/errors/duplicate-credit.exception.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-11 | - | - | `migrations/20261230_create_points_credit.ts` | section 6, slice 8 |
| ST-RWD01-008-BE-12 | - | - | `tests/api/credit-queue.spec.ts` | section 6, slice 8 |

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
| TBD-RWD01-13 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
