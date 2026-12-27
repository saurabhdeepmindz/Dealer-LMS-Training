# Sub-tasks · US-CUS02-004 Platform returns my progress, scores and rewards on any device

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-CUS02-004** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-CUS02-004 Platform returns my progress, scores and rewards on any device |
| Epic | EPIC-CUS-02 (Session, menu and system states) |
| Layer | Back end |
| Story size | Medium |
| Built from | LLD-EPIC-CUS-02-session-menu-states-v0.1.md, slice 4; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 13 |
| Acceptance criteria | 7 (4 security) |
| Contracts | API-PRG-02, API-PRG-04 |
| Items decided later (TBD) | TBD-CUS02-02 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-CUS02-004-01 | AC-CUS-02-X-02 | Given a customer's progress, scores and rewards, when they are stored, then each is held against the Customer ID inside the tenant and is not readable by another tenant. | TC-CUS02-004-J01 | TC-CUS02-004-P01 | ST-CUS02-004-BE-01, ST-CUS02-004-BE-03 |
| AC-US-CUS02-004-02 | AC-CUS-20-09 | Given the customer signs in on a second device, when My progress is asked for, then the same progress, scores and rewards as on the first device are returned. | TC-CUS02-004-J02 | TC-CUS02-004-P02 | ST-CUS02-004-BE-01, ST-CUS02-004-BE-03 |
| AC-US-CUS02-004-03 | AC-CUS-22-06 | Given the customer ended the session on a kiosk, when the same customer signs in on a phone, then the progress saved before the exit is returned and the next step is named. | TC-CUS02-004-J03 | TC-CUS02-004-P03 | ST-CUS02-004-BE-01, ST-CUS02-004-BE-03 |
| AC-US-CUS02-004-04 | AC-SEC-CUS-02-X-01 | Given a request to read or save progress without a valid session, when it is made, then it is refused with the standard error and a security-log entry is written. | TC-CUS02-004-S01 (security) | - | ST-CUS02-004-BE-01 |
| AC-US-CUS02-004-05 | AC-SEC-CUS-02-X-02 | Given a progress request with a customer identifier of another customer, when it is sent, then the other customer's record is neither returned nor changed. | TC-CUS02-004-S02 (security) | - | ST-CUS02-004-BE-03 |
| AC-US-CUS02-004-06 | AC-SEC-CUS-20-02 | Given a customer who changes the customer or tenant identifier in a progress or session request, when the request is sent, then only the signed-in customer's own record is returned or changed. | TC-CUS02-004-S03 (security) | - | ST-CUS02-004-BE-03 |
| AC-US-CUS02-004-07 | AC-SEC-CUS-02-X-05 | Given progress is read, when the data is stored and returned, then it is encrypted at rest and the read response marks it as not to be stored by browsers. | TC-CUS02-004-S04 (security) | - | ST-CUS02-004-BE-02 |

| Contract | Contract check | Card |
|---|---|---|
| API-PRG-02 | TC-CUS02-004-C02 | ST-CUS02-004-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-CUS02-004-BE-03, ST-CUS02-004-BE-05 |
| EncryptionBaseline | ST-PLT01-014-IN-02 | ST-CUS02-004-BE-04 |
| NoStoreInterceptor | ST-PLT01-011-BE-05 | ST-CUS02-004-BE-01 |
| ResponseMapper | ST-PLT01-011-BE-04 | ST-CUS02-004-BE-02 |
| RouteGuard | ST-PLT01-001-BE-01 | ST-CUS02-004-BE-01 |
| SessionGuard | ST-PLT01-010-BE-08 | ST-CUS02-004-BE-01 |
| TenantContext | ST-PLT01-001-BE-09 | ST-CUS02-004-BE-03 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-CUS02-004-BE-12 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| CustomerIdleGuard | ST-CUS02-003-BE-02 | ST-CUS02-004-BE-01 |

## 4. Work order (test first)

Start with card ST-CUS02-004-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-CUS02-004-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-CUS02-004-BE-12 | supporting unit test | CreateProgressMigration: up, down |
| 2 | ST-CUS02-004-BE-04 | supporting unit test | Progress: (model) |
| 3 | ST-CUS02-004-BE-06 | supporting unit test | StageStatePort: statesFor, refresh |
| 4 | ST-CUS02-004-BE-08 | supporting unit test | ResultsPort: scoresFor, rewardsFor |
| 5 | ST-CUS02-004-BE-10 | supporting unit test | CertificateStatePort: isEarned |
| 6 | ST-CUS02-004-BE-07 | supporting unit test | InMemoryStageState: statesFor, refresh, seed |
| 7 | ST-CUS02-004-BE-09 | supporting unit test | InMemoryResults: scoresFor, rewardsFor, seed |
| 8 | ST-CUS02-004-BE-11 | supporting unit test | InMemoryCertificateState: isEarned, seed |
| 9 | ST-CUS02-004-BE-05 | supporting unit test | ProgressRepository: listByCustomer, findForUpdate, upsertStep, deleteOlderThan |
| 10 | ST-CUS02-004-BE-03 | TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03 | ProgressService: read |
| 11 | ST-CUS02-004-BE-02 | TC-CUS02-004-S04 | ProgressTransformer: toResponse |
| 12 | ST-CUS02-004-BE-01 | TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01, TC-CUS02-004-C02 | ProgressController: read |
| 13 | ST-CUS02-004-BE-13 | supporting unit test | TenancyProbe: crossTenantRead, crossTenantWrite |

## 5. The sub-tasks

### ST-CUS02-004-BE-01 ProgressController

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/controllers/programme/progress.controller.ts` (new). Test file: `backend/apps/customer-api/src/controllers/programme/progress.controller.spec.ts`. |
| Classes and methods | ProgressController: read |
| What to do | **Call SessionGuard.canActivate** (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08) for control A01; do not rebuild it.<br>`read`:<br>1. Signed-in route (SessionGuard, RouteGuard, CustomerIdleGuard).<br>2. No customer id in the path or query: the customer is the caller.<br>3. ProgressService.read.<br>4. ProgressTransformer: NoStoreInterceptor marks it not cacheable.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ProgressService.read (ST-CUS02-004-BE-03); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CustomerIdleGuard (ST-CUS02-003-BE-02); ProgressTransformer (ST-CUS02-004-BE-02) |
| Test first | Cases TC-CUS02-004-C02, TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01. API test (P cases): the route answers as the contract says for a good call and for each refusal it names. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress.controller.ts` |
| OWASP | A01 · AC-SEC-CUS-02-X-01 · Progress read without a valid session is refused and logged |
| Identifiers in the path | Not applicable: the route has no identifier in its path (the dealer token and the registration handle travel in the query or the body and are checked by the DTO). The route stays on the public-route manifest and in the hostile-input sweep. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-004-C02, TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01). The security test TC-CUS02-004-S01 of AC-SEC-CUS-02-X-01 passes, and `@owasp A01 AC-SEC-CUS-02-X-01` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-02 ProgressTransformer

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/apps/customer-api/src/transformer/progress.transformer.ts` (new). Test file: `backend/apps/customer-api/src/transformer/progress.transformer.spec.ts`. |
| Classes and methods | ProgressTransformer: toResponse |
| What to do | **Call NoStoreInterceptor.intercept** (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05) for control A02; do not rebuild it.<br>`toResponse`:<br>1. Return only what the contract answers: 200 {data:{percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages:[{stageId, state: done / open / locked, percent}], next:{lessonId, stageId}, scores, rewards, certificateEarned}} (suggested shape); not cacheable by browsers<br>2. Leave out every secret and every personal field (ResponseMapper rules); no stored value is copied as it is. |
| Depends on | ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04) |
| Test first | Cases TC-CUS02-004-S04. Unit test: the answer holds only the fields of the contract; a secret or personal field in the input never comes out. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/progress.transformer.ts` |
| OWASP | A02 · AC-SEC-CUS-02-X-05 · A progress read response is marked not to be stored by browsers |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-004-S04). The security test TC-CUS02-004-S04 of AC-SEC-CUS-02-X-05 passes, and `@owasp A02 AC-SEC-CUS-02-X-05` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-03 ProgressService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/services/progress.service.ts` (new). Test file: `backend/libs/learning/src/services/progress.service.spec.ts`. |
| Classes and methods | ProgressService: read |
| What to do | **Call BaseModel.forTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10) for control A01; do not rebuild it.<br>**Call TenantContext.requireTenant** (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) for control A01; do not rebuild it.<br>`read`:<br>1. Customer and tenant from the verified session only (TenantContext.requireTenant); a customer or tenant id sent by the caller is ignored.<br>2. ProgressRepository.listByCustomer (tenant filter by BaseModel.forTenant).<br>3. StageStatePort.statesFor for stage states, percent and next step (implemented by StageProgressService and NextStepPicker of EPIC-CUS-03; the stage rules are theirs).<br>4. ResultsPort.scoresFor and rewardsFor.<br>5. CertificateStatePort.isEarned.<br>6. Compose percent, stagesStarted, stagesTotal, lessonsDone, lessonsTotal, stages, next, scores, rewards, certificateEarned. |
| Depends on | TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); ProgressRepository.listByCustomer (ST-CUS02-004-BE-05); StageStatePort.statesFor (ST-CUS02-004-BE-06); ResultsPort.scoresFor (ST-CUS02-004-BE-08); CertificateStatePort.isEarned (ST-CUS02-004-BE-10) |
| Test first | Cases TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/services/progress.service.ts` |
| OWASP | A01 · AC-SEC-CUS-02-X-02; AC-SEC-CUS-20-02 · A progress read with another customer's identifier returns nothing of that customer (held against the Customer ID inside the tenant); Changing the customer or tenant identifier in a request returns only the signed-in customer's own record |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03). The security test TC-CUS02-004-S02 of AC-SEC-CUS-02-X-02 passes, and `@owasp A01 AC-SEC-CUS-02-X-02` is in the class block of the pseudo-code; the class is not marked built before. The security test TC-CUS02-004-S03 of AC-SEC-CUS-20-02 passes, and `@owasp A01 AC-SEC-CUS-20-02` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-04 Progress

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/models/progress.model.ts` (new). Test file: `backend/libs/learning/src/models/progress.model.spec.ts`. |
| Classes and methods | Progress: (model) |
| What to do | 1. LLD says: (model)<br>2. Table progress: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at<br>3. Rule: One row per tenant, customer and lesson (unique); written in one transaction with the stage state; personal data, encrypted at rest (storage level, EncryptionBaseline); removed by the retention job |
| Depends on | EncryptionBaseline (LLD-EPIC-PLT-01, ST-PLT01-014-IN-02) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/models/progress.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-05 ProgressRepository

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `backend/libs/learning/src/repositories/progress/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `backend/libs/learning/src/repositories/progress/contract.spec.ts`. |
| Classes and methods | ProgressRepository: listByCustomer, findForUpdate, upsertStep, deleteOlderThan |
| What to do | `listByCustomer`:<br>1. Query table progress through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at<br>`findForUpdate`:<br>1. Read table progress by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at<br>`upsertStep`:<br>1. Query table progress through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at<br>`deleteOlderThan`:<br>1. Query table progress through the model with the tenant filter and bound values.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); Progress (ST-CUS02-004-BE-04) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/repositories/progress/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-06 StageStatePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/stage-state.port.ts` (new). Test file: `backend/libs/learning/src/ports/stage-state.port.spec.ts`. |
| Classes and methods | StageStatePort: statesFor, refresh |
| What to do | Contract of statesFor: input, answer and refusals as in the register of LLD section 3 (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save calls refresh.).<br>`statesFor`: Contract of refresh: input, answer and refusals as in the register of LLD section 3 (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save calls refresh.). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-07 InMemoryStageState

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/ports/stage-state.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/stage-state.fakes.spec.ts`. |
| Classes and methods | InMemoryStageState: statesFor, refresh, seed |
| What to do | `statesFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`refresh`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-08 ResultsPort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/results.port.ts` (new). Test file: `backend/libs/learning/src/ports/results.port.spec.ts`. |
| Classes and methods | ResultsPort: scoresFor, rewardsFor |
| What to do | Contract of scoresFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the assessment epic (scores) and the reward epic (rewards).).<br>`scoresFor`: Contract of rewardsFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the assessment epic (scores) and the reward epic (rewards).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-09 InMemoryResults

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/libs/learning/src/ports/results.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/results.fakes.spec.ts`. |
| Classes and methods | InMemoryResults: scoresFor, rewardsFor, seed |
| What to do | `scoresFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`rewardsFor`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-10 CertificateStatePort

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/certificate-state.port.ts` (new). Test file: `backend/libs/learning/src/ports/certificate-state.port.spec.ts`. |
| Classes and methods | CertificateStatePort: isEarned |
| What to do | Contract of isEarned: input, answer and refusals as in the register of LLD section 3 (Implemented by the certificate epic (API-CRT-01).). |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-11 InMemoryCertificateState

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `backend/libs/learning/src/ports/certificate-state.fakes.ts` (new). Test file: `backend/libs/learning/src/ports/certificate-state.fakes.spec.ts`. |
| Classes and methods | InMemoryCertificateState: isEarned, seed |
| What to do | `isEarned`: Behave as the real class will, from the values given to seed(); keep everything in memory.<br>`seed`: Fill the stand-in with the values a test wants (tenant, dealer, look ...). |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-12 CreateProgressMigration

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/migrations/YYYYMMDDHHmm_create_progress_table.ts` (new). |
| Classes and methods | CreateProgressMigration: up, down |
| What to do | `up`:<br>1. Create table progress with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>2. Columns of progress: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done), tip_index, saved_at<br>`down`: Drop progress in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_progress_table.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-CUS02-004-BE-13 TenancyProbe

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `backend/tests/tenancy/tenancy-probe.ts` (extend). Test file: `backend/tests/tenancy/tenancy-probe.spec.ts`. |
| Classes and methods | TenancyProbe: crossTenantRead, crossTenantWrite |
| What to do | `crossTenantRead`:<br>1. Create progress rows in tenant A and sign in as a customer of tenant B.<br>2. Call API-PRG-02 with ids of tenant A; assert 404 or an empty answer and no data of A.<br>`crossTenantWrite`:<br>1. Sign in as a customer of tenant B and call API-PRG-04 with a lesson id of tenant A.<br>2. Assert the refusal (404/403) and that no row is written in either tenant. |
| Depends on | none (can start at once) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-CUS02-004. |
| Pseudo-code | `docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/tests/tenancy/tenancy-probe.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-CUS02-004-BE-01 | AC-US-CUS02-004-01, AC-US-CUS02-004-02, AC-US-CUS02-004-03, AC-US-CUS02-004-04 | TC-CUS02-004-P01, TC-CUS02-004-P02, TC-CUS02-004-P03, TC-CUS02-004-S01, TC-CUS02-004-C02 | `backend/apps/customer-api/src/controllers/programme/progress.controller.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-02 | AC-US-CUS02-004-07 | TC-CUS02-004-S04 | `backend/apps/customer-api/src/transformer/progress.transformer.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-03 | AC-US-CUS02-004-01, AC-US-CUS02-004-02, AC-US-CUS02-004-03, AC-US-CUS02-004-05, AC-US-CUS02-004-06 | TC-CUS02-004-J01, TC-CUS02-004-J02, TC-CUS02-004-J03, TC-CUS02-004-S02, TC-CUS02-004-S03 | `backend/libs/learning/src/services/progress.service.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-04 | - | - | `backend/libs/learning/src/models/progress.model.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-05 | - | - | `backend/libs/learning/src/repositories/progress/contract.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-06 | - | - | `backend/libs/learning/src/ports/stage-state.port.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-07 | - | - | `backend/libs/learning/src/ports/stage-state.fakes.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-08 | - | - | `backend/libs/learning/src/ports/results.port.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-09 | - | - | `backend/libs/learning/src/ports/results.fakes.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-10 | - | - | `backend/libs/learning/src/ports/certificate-state.port.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-11 | - | - | `backend/libs/learning/src/ports/certificate-state.fakes.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-12 | - | - | `backend/migrations/YYYYMMDDHHmm_create_progress_table.ts` | section 6, slice 4 |
| ST-CUS02-004-BE-13 | - | - | `backend/tests/tenancy/tenancy-probe.ts` | section 6, slice 4 |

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
| P-6 | Progress retention period | {blue}None until the tenant answers Q-009; the job removes nothing meanwhile{/blue} | open |
| P-9 | ResultsPort (scoresFor, rewardsFor) and CertificateStatePort (isEarned) method names | {blue}Owners of EPIC-CUS-06, RWD-01 and CUS-07 confirm; the methods are the minimum this epic needs. StageStatePort and LessonReaderPort are already implemented in LLD-EPIC-CUS-03{/blue} | open |
| P-11 | The story rule 'later save wins' and the tip transition table of EPIC-CUS-03 (seen to skipped refused) overlap | {blue}Order in the transaction: LaterWinsPolicy.resolve (two saves at the same moment, under a row lock), then LessonProgressService.applyStep (tip rules), then StageStatePort.refresh; the applyStep call asked for in CUS-03 P-10 is accepted; owners of CUS-02 and CUS-03 confirm{/blue} | open |
| TBD-CUS02-02 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-CUS-02-session-menu-states-v0.1.md, the story and the pseudo-code. |
