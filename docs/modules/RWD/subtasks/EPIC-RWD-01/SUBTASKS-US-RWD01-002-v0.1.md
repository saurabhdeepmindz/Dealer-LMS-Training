# Sub-tasks · US-RWD01-002 Platform grants a tier once when a stage is completed

**Version 0.1** · 29 Dec 2026 · Draft for review  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Purpose and status

This document turns the LLD slice of **US-RWD01-002** into work cards. Each card is one reserved sub-task id: it names the file, the class and methods, what to do, what it needs, the test written first, the pseudo-code to start from and when it is done. Ids are never changed here. Sizes are relative; hours are shared out at sprint planning, never here.

| Item | Value |
|---|---|
| Story | US-RWD01-002 Platform grants a tier once when a stage is completed |
| Epic | EPIC-RWD-01 (Rewards, coupons and points) |
| Layer | Back end |
| Story size | High |
| Built from | LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, slice 2; stories file of the epic; the pseudo-code folder of the epic (written in the same pass) |
| Sub-tasks (cards) | 12 |
| Acceptance criteria | 6 (1 security) |
| Contracts | none (internal story) |
| Items decided later (TBD) | TBD-RWD01-03 |
| Version | v0.1 draft |

## 2. Acceptance criteria and tests

The security criteria (AC-SEC) have one security test each (S01, S02, ...); the other criteria have a unit test and an API test. {blue}Which card makes a plain criterion pass is a suggestion: the API card and the main service card (back end) or the page card (front end); change it at sprint planning if the team cuts the work differently.{/blue}

| Criterion | Epic criterion | Meaning | Unit test (J) or security test (S) | API (P) test | Card(s) that make it pass |
|---|---|---|---|---|---|
| AC-US-RWD01-002-01 | AC-RWD01-X-05 | Given a tenant that has not set a tier, when a customer completes the stage, then the tier is granted without a reward and no coupon or points are created. | TC-RWD01-002-J01 | TC-RWD01-002-P01 | ST-RWD01-002-BE-01 |
| AC-US-RWD01-002-02 | AC-RWD01-X-08 | Given a customer who completes the stage for a tier, when the platform checks the condition, then the tier is granted: Tier 1 with Awareness finished, Tier 2 with Awareness and Education, Tier 3 with all three pillars and the assessment passed. | TC-RWD01-002-J02 | TC-RWD01-002-P02 | ST-RWD01-002-BE-01 |
| AC-US-RWD01-002-03 | AC-RWD01-X-09 | Given a customer who has not finished the stage, or has not passed the assessment for Tier 3, when a grant is attempted, then it is refused and no coupon or points are created. | TC-RWD01-002-J03 | TC-RWD01-002-P03 | ST-RWD01-002-BE-01 |
| AC-US-RWD01-002-04 | AC-RWD01-X-10 | Given a customer who already holds a tier, when the same stage is completed again, retried or sent twice, then no second grant, coupon or credit is made. | TC-RWD01-002-J04 | TC-RWD01-002-P04 | ST-RWD01-002-BE-01 |
| AC-US-RWD01-002-05 | AC-RWD01-X-11 | Given a tier changed by the tenant after a customer earned it, when the customer's reward is read, then it shows the value and validity at the time of earning. | TC-RWD01-002-J05 | TC-RWD01-002-P05 | ST-RWD01-002-BE-01 |
| AC-US-RWD01-002-06 | AC-SEC-RWD01-X-10 | Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | TC-RWD01-002-S01 (security) | - | ST-RWD01-002-BE-01 |

| Contract | Contract check | Card |
|---|---|---|
| TBD-RWD01-03 | TC-RWD01-002-C03 | ST-RWD01-002-BE-01 |

## 3. What must exist first

This epic has no foundation work package of its own (no card with story number 000). The cards below need the platform classes and the cards of other slices that are listed here.

**Platform classes called (LLD-EPIC-PLT-01).** The cards call these and do not rebuild them.

| Platform class | Platform sub-task | Called by card |
|---|---|---|
| BaseModel | ST-PLT01-001-BE-10 | ST-RWD01-002-BE-08 |
| OutboxDispatcher | ST-PLT01-006-BE-05 | ST-RWD01-002-BE-06 |
| TenantContext | ST-PLT01-001-BE-09 | ST-RWD01-002-BE-06, ST-RWD01-002-BE-08 |
| TenantPolicyBuilder | ST-PLT01-001-BE-12 | ST-RWD01-002-BE-11 |
| TransactionHelper | ST-PLT01-006-BE-01 | ST-RWD01-002-BE-01 |

**Cards of other stories of this epic.**

| Class | Card | Needed by card |
|---|---|---|
| RewardTierService | ST-RWD01-001-BE-04 | ST-RWD01-002-BE-01 |
| TierNotFoundException | ST-RWD01-001-BE-08 | ST-RWD01-002-BE-02 |
| CouponIssueService | ST-RWD01-004-BE-01 | ST-RWD01-002-BE-01, ST-RWD01-002-BE-12 |
| LoyaltyCreditService | ST-RWD01-008-BE-01 | ST-RWD01-002-BE-01 |
| RewardAuditRecorder | ST-RWD01-011-BE-01 | ST-RWD01-002-BE-01 |

## 4. Work order (test first)

Start with card ST-RWD01-002-BE-01: it writes every test case of section 2 as a failing test. Then each card starts by taking its own tests from that pack.

| Order | Sub-task | Tests to write first | Then write |
|---|---|---|---|
| 0 | ST-RWD01-002-BE-01 | Every test case of section 2 (tests only, all failing) | Nothing yet |
| 1 | ST-RWD01-002-BE-11 | supporting unit test | CreateTierGrantMigration: up, down |
| 2 | ST-RWD01-002-BE-07 | supporting unit test | TierGrantModel: (table tier_grant, extends BaseModel) |
| 3 | ST-RWD01-002-BE-09 | supporting unit test | TierNotEarnedException: toBody |
| 4 | ST-RWD01-002-BE-10 | supporting unit test | GrantFailedException: toBody |
| 5 | ST-RWD01-002-BE-03 | supporting unit test | StageProgressReaderPort: stagesCompleted, assessmentPassed |
| 6 | ST-RWD01-002-BE-04 | supporting unit test | InMemoryStageProgressReader: seed, stagesCompleted, assessmentPassed |
| 7 | ST-RWD01-002-BE-02 | supporting unit test | TierConditionPolicy: conditionOf, isMet |
| 8 | ST-RWD01-002-BE-08 | supporting unit test | TierGrantRepository: find, insert |
| 9 | ST-RWD01-002-BE-01 | TC-RWD01-002-J01, TC-RWD01-002-P01, TC-RWD01-002-J02, TC-RWD01-002-P02, TC-RWD01-002-J03, TC-RWD01-002-P03, TC-RWD01-002-J04, TC-RWD01-002-P04, TC-RWD01-002-J05, TC-RWD01-002-P05, TC-RWD01-002-S01, TC-RWD01-002-C03 | RewardTierGrantService: grant, grantFor |
| 10 | ST-RWD01-002-BE-05 | supporting unit test | StageCompletedEvent: (interface: tenantId, customerId, stage, completedAt, eventKey) |
| 11 | ST-RWD01-002-BE-06 | supporting unit test | StageCompletedProcessor: handle |
| 12 | ST-RWD01-002-BE-12 | supporting unit test | TierGrantAtomicSpec: assertAllOrNothing, assertRepeatNoSecondEffect, assertNotEarnedNothingCreated |

## 5. The sub-tasks

### ST-RWD01-002-BE-01 RewardTierGrantService

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `libs/rewards/src/services/reward-tier-grant.service.ts` (new). Test file: `libs/rewards/src/services/reward-tier-grant.service.spec.ts`. |
| Classes and methods | RewardTierGrantService: grant, grantFor |
| What to do | **Call TransactionHelper, IdempotencyInterceptor** (LLD-EPIC-PLT-01) for control A04; do not rebuild it.<br>`grant`:<br>1. TierConditionPolicy.isMet(tier, StageProgressReaderPort): Tier 1 Awareness completed; Tier 2 Awareness and Education; Tier 3 all three with the assessment passed. Not met: write the entry and stop (TierNotEarnedException, nothing created).<br>2. TierGrantRepository.find(customer, tier): found, return it unchanged.<br>3. TransactionHelper.run: insert the grant (value and validity copied from RewardTierService.rewardOf), then CouponIssueService.issue (reward type discount or free service) or LoyaltyCreditService.queueCredit (points), then RewardAuditRecorder.record; if any step fails nothing is kept (GrantFailedException).<br>4. The unique key (customer, tier) makes a repeated event harmless.<br>`grantFor`:<br>1. Read the earned tier of the customer from the stage-completed event (stage Awareness gives tier 1, Education tier 2, Assessment passed tier 3).<br>2. Call grant for that tier and for every lower tier not yet held, in order, inside one call of the processor.<br>3. Return the grants made; a tier already held is returned unchanged and counted as no new grant.<br>**Test pack.** This card also owns the story's test pack: write every test case of section 2 first as failing tests (security cases S as placeholders that become real as the control cards are built). |
| Depends on | TierConditionPolicy.isMet (ST-RWD01-002-BE-02); TierGrantRepository.find (ST-RWD01-002-BE-08); CouponIssueService.issue (slice 4) (ST-RWD01-004-BE-01); LoyaltyCreditService.queueCredit (slice 8) (ST-RWD01-008-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StageProgressReaderPort (ST-RWD01-002-BE-03); TierNotEarnedException (ST-RWD01-002-BE-09); RewardTierService.rewardOf (ST-RWD01-001-BE-04); RewardAuditRecorder.record (ST-RWD01-011-BE-01); GrantFailedException (ST-RWD01-002-BE-10) |
| Test first | Cases TC-RWD01-002-C03, TC-RWD01-002-J01, TC-RWD01-002-J02, TC-RWD01-002-J03, TC-RWD01-002-J04, TC-RWD01-002-J05, TC-RWD01-002-P01, TC-RWD01-002-P02, TC-RWD01-002-P03, TC-RWD01-002-P04, TC-RWD01-002-P05, TC-RWD01-002-S01. Unit test beside the class: one case per step of the pseudo-code and one per refusal. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/reward-tier-grant.service.ts` |
| OWASP | A04 · AC-SEC-RWD01-X-10 · None of them is kept; a tier is never granted without its coupon or credit request |
| Rollback test | Make the second write fail and show that the first is undone (one transaction); a supporting test that carries US-RWD01-002. |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (TC-RWD01-002-C03, TC-RWD01-002-J01, TC-RWD01-002-J02, TC-RWD01-002-J03, TC-RWD01-002-J04, TC-RWD01-002-J05, TC-RWD01-002-P01, TC-RWD01-002-P02, TC-RWD01-002-P03, TC-RWD01-002-P04, TC-RWD01-002-P05, TC-RWD01-002-S01). The security test TC-RWD01-002-S01 of AC-SEC-RWD01-X-10 passes, and `@owasp A04 AC-SEC-RWD01-X-10` is in the class block of the pseudo-code; the class is not marked built before. Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-02 TierConditionPolicy

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/policies/tier-condition.policy.ts` (new). Test file: `libs/rewards/src/policies/tier-condition.policy.spec.ts`. |
| Classes and methods | TierConditionPolicy: conditionOf, isMet |
| What to do | `conditionOf`:<br>1. Return the condition of the tier: tier 1 Awareness finished; tier 2 Awareness and Education finished; tier 3 all three pillars finished with the assessment passed.<br>2. A tier number that is not 1, 2 or 3 is a defect: throw TierNotFoundException.<br>`isMet`:<br>1. Read the stages finished and the assessment result of the customer through StageProgressReaderPort (stagesCompleted, assessmentPassed).<br>2. Compare them with conditionOf(tier); return true only when every stage of the condition is finished (and, for tier 3, the assessment is passed).<br>3. Return false when the port gives nothing for the customer; never guess a stage as finished. |
| Depends on | TierNotFoundException (ST-RWD01-001-BE-08); StageProgressReaderPort (ST-RWD01-002-BE-03) |
| Test first | Unit test: each rule at its limit, one below and one above. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/tier-condition.policy.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-03 StageProgressReaderPort

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/ports/stage-progress-reader.port.ts` (new). Test file: `libs/rewards/src/ports/stage-progress-reader.port.spec.ts`. |
| Classes and methods | StageProgressReaderPort: stagesCompleted, assessmentPassed |
| What to do | 1. Input: tenantId and customerId. Answer: the list of finished stages (awareness, education, assessment) with the finish time of each; an empty list when none.<br>2. Refusals: none for an unknown customer (empty list); a failure of the owner is an error the caller treats as 'not earned yet', never as earned.<br>`stagesCompleted`:<br>1. Input: tenantId and customerId. Answer: true when the customer's latest assessment attempt is passed, else false.<br>2. Never return the score or the answers; the grant needs only the yes or no. |
| Depends on | none (can start at once) |
| Test first | Contract test of the port against the stand-in: same inputs and answers as the owner epic will give. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/stage-progress-reader.port.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-04 InMemoryStageProgressReader

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/ports/stage-progress-reader.fakes.ts` (new). Test file: `libs/rewards/src/ports/stage-progress-reader.fakes.spec.ts`. |
| Classes and methods | InMemoryStageProgressReader: seed, stagesCompleted, assessmentPassed |
| What to do | `seed`: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).<br>`stagesCompleted`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once.<br>`assessmentPassed`:<br>1. Keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.<br>2. Never read or write a file, a table or the network; failNext, where the class has it, makes the next call fail once. |
| Depends on | none (can start at once) |
| Test first | Unit test: the stand-in answers as the port says and can be told what to return (seed, failNext). No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/stage-progress-reader.fakes.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-05 StageCompletedEvent

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/interfaces/stage-completed-event.interface.ts` (new). Test file: `libs/rewards/src/interfaces/stage-completed-event.interface.spec.ts`. |
| Classes and methods | StageCompletedEvent: (interface: tenantId, customerId, stage, completedAt, eventKey) |
| What to do | 1. Named in the LLD: interface: tenantId, customerId, stage, completedAt, eventKey<br>2. Declare tenantId, customerId, stage (awareness, education, assessment), completedAt and eventKey (unique per customer and stage).<br>3. No name, number or other personal field is part of the message; the processor reads the customer by id only. |
| Depends on | none (can start at once) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/interfaces/stage-completed-event.interface.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-06 StageCompletedProcessor

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `apps/background-worker/src/processors/stage-completed.processor.ts` (new). Test file: `apps/background-worker/src/processors/stage-completed.processor.spec.ts`. |
| Classes and methods | StageCompletedProcessor: handle |
| What to do | `handle`: Called by OutboxDispatcher for the effect name stage.completed. Sets TenantContext.run(event.tenantId), calls RewardTierGrantService.grant for each tier the stage can earn. An error leaves the outbox entry to be retried. |
| Depends on | OutboxDispatcher.dispatch (LLD-EPIC-PLT-01, ST-PLT01-006-BE-05); TenantContext.run (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); RewardTierGrantService.grant (ST-RWD01-002-BE-01) |
| Test first | Unit test beside the class: one case per step of the pseudo-code and one per refusal. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/background-worker/src/processors/stage-completed.processor.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-07 TierGrantModel

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/models/tier-grant.model.ts` (new). Test file: `libs/rewards/src/models/tier-grant.model.spec.ts`. |
| Classes and methods | TierGrantModel: (table tier_grant, extends BaseModel) |
| What to do | 1. Table tier_grant: id, tenant_id, customer_id, tier, earned_at, reward_type, value, validity_days (copied at earning)<br>2. Rule: Unique on tenant, customer and tier; never updated |
| Depends on | none (can start at once) |
| Test first | Unit test: the record keeps its columns and every read is tenant-scoped. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/models/tier-grant.model.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-08 TierGrantRepository

| Item | Detail |
|---|---|
| Relative size | Medium |
| Files | `libs/rewards/src/repositories/tier-grant/contract.ts` (new) (with `database.ts` and `index.ts` of the same folder, rule B5). Test file: `libs/rewards/src/repositories/tier-grant/contract.spec.ts`. |
| Classes and methods | TierGrantRepository: find, insert |
| What to do | `find`:<br>1. Read table tier_grant by the key in the method name; the tenant filter is always on (BaseModel.forTenant); return nothing when absent.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, earned_at, reward_type, value, validity_days (copied at earning)<br>`insert`:<br>1. Insert the row of table tier_grant in one statement; tenant_id comes from TenantContext, never from the caller; return the stored row.<br>2. No raw SQL text is built from input. Columns are in LLD section 5: id, tenant_id, customer_id, tier, earned_at, reward_type, value, validity_days (copied at earning) |
| Depends on | BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09) |
| Test first | Integration test on the test database: each method with two tenants; the other tenant's rows never appear. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/repositories/tier-grant/contract.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-09 TierNotEarnedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/tier-not-earned.exception.ts` (new). Test file: `libs/rewards/src/errors/tier-not-earned.exception.spec.ts`. |
| Classes and methods | TierNotEarnedException: toBody |
| What to do | `toBody`:<br>1. Raised when: Condition not met. What the caller gets: Nothing created, entry written.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/tier-not-earned.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-10 GrantFailedException

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `libs/rewards/src/errors/grant-failed.exception.ts` (new). Test file: `libs/rewards/src/errors/grant-failed.exception.spec.ts`. |
| Classes and methods | GrantFailedException: toBody |
| What to do | `toBody`:<br>1. Raised when: A step of the transaction failed. What the caller gets: Roll back everything, retry later.<br>2. Carry a stable error code and a safe message; no name, number or code value in the message (the platform error filter builds the body). |
| Depends on | none (can start at once) |
| Test first | Unit test: the error body holds the standard code and message and no personal data. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/errors/grant-failed.exception.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-11 CreateTierGrantMigration

| Item | Detail |
|---|---|
| Relative size | Small |
| Files | `migrations/20261230_create_tier_grant.ts` (new). |
| Classes and methods | CreateTierGrantMigration: up, down |
| What to do | `up`: Create table tier_grant_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).<br>`down`: Drop tier_grant_model in reverse order of creation (policy first, then table). |
| Depends on | TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12) |
| Test first | Migration test on an empty database: up makes the tables with tenant_id and the policy; down removes them. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/migrations/20261230_create_tier_grant.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

### ST-RWD01-002-BE-12 TierGrantAtomicSpec

| Item | Detail |
|---|---|
| Relative size | Large |
| Files | `tests/api/tier-grant-atomic.spec.ts` (new). Test file: `tests/api/tier-grant-atomic.spec.spec.ts`. |
| Classes and methods | TierGrantAtomicSpec: assertAllOrNothing, assertRepeatNoSecondEffect, assertNotEarnedNothingCreated |
| What to do | `assertAllOrNothing`:<br>1. Seed a customer who earned tier 1; make CouponIssueService.issue fail once (failNext on the stand-in).<br>2. Call RewardTierGrantService.grant; expect GrantFailedException and no row in tier_grant, coupon or points_credit.<br>`assertRepeatNoSecondEffect`:<br>1. Call grant twice for the same customer and tier, and send the same event key twice to the processor.<br>2. Expect one tier_grant row, one coupon and one points credit; the second call returns the first result.<br>`assertNotEarnedNothingCreated`:<br>1. Seed a customer who finished only Awareness; call grant for tier 2.<br>2. Expect TierNotEarnedException, one audit entry for the refusal and no row in tier_grant, coupon or points_credit. |
| Depends on | CouponIssueService.issue (ST-RWD01-004-BE-01); RewardTierGrantService.grant (ST-RWD01-002-BE-01); GrantFailedException (ST-RWD01-002-BE-10); TierNotEarnedException (ST-RWD01-002-BE-09) |
| Test first | This card is itself a test: it must run green in the pipeline and fail when the control it walks is removed. No case id of its own: it carries US-RWD01-002. |
| Pseudo-code | `docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/tests/api/tier-grant-atomic.spec.ts` |
| Prevention checks | not applicable: Branch table (not a shared client, guard or interceptor); Rollback test (no write of more than one row); Date rule (no date or time comparison); Identifiers in the path (not a route); Credential question (no form); Late call (not a sign-out or an end of session). |
| Done when | Every test of this card passes (its supporting tests). Class within 250 lines and methods within 30 lines; the pseudo-code status goes from pseudo to built; the LLD is updated if anything differs. |

## 6. Trace of the story's sub-tasks

| Sub-task | Criteria | Test cases | File | LLD section |
|---|---|---|---|---|
| ST-RWD01-002-BE-01 | AC-US-RWD01-002-01, AC-US-RWD01-002-02, AC-US-RWD01-002-03, AC-US-RWD01-002-04, AC-US-RWD01-002-05, AC-US-RWD01-002-06 | TC-RWD01-002-J01, TC-RWD01-002-P01, TC-RWD01-002-J02, TC-RWD01-002-P02, TC-RWD01-002-J03, TC-RWD01-002-P03, TC-RWD01-002-J04, TC-RWD01-002-P04, TC-RWD01-002-J05, TC-RWD01-002-P05, TC-RWD01-002-S01, TC-RWD01-002-C03 | `libs/rewards/src/services/reward-tier-grant.service.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-02 | - | - | `libs/rewards/src/policies/tier-condition.policy.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-03 | - | - | `libs/rewards/src/ports/stage-progress-reader.port.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-04 | - | - | `libs/rewards/src/ports/stage-progress-reader.fakes.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-05 | - | - | `libs/rewards/src/interfaces/stage-completed-event.interface.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-06 | - | - | `apps/background-worker/src/processors/stage-completed.processor.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-07 | - | - | `libs/rewards/src/models/tier-grant.model.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-08 | - | - | `libs/rewards/src/repositories/tier-grant/contract.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-09 | - | - | `libs/rewards/src/errors/tier-not-earned.exception.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-10 | - | - | `libs/rewards/src/errors/grant-failed.exception.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-11 | - | - | `migrations/20261230_create_tier_grant.ts` | section 6, slice 2 |
| ST-RWD01-002-BE-12 | - | - | `tests/api/tier-grant-atomic.spec.ts` | section 6, slice 2 |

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
| TBD-RWD01-03 | Items the story leaves for a later decision | {blue}Keep the port or the sample text named on the card; do not wait for the answer.{/blue} | open |
| SP-1 | Which card makes a plain criterion pass is a suggestion (API and main service, or the page) | {blue}Accept for the first sprint; the team may move a criterion to another card{/blue} | open |
| SP-2 | The test pack has no card of its own because the LLD reserves one id per file | {blue}The card named in section 4 also owns the test pack{/blue} | open |

## 9. Version history

| Version | Date | Change |
|---|---|---|
| v0.1 | 29 Dec 2026 | First draft from LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md, the story and the pseudo-code. |
