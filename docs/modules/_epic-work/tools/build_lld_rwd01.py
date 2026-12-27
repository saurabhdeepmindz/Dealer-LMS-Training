# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md.  Run: python -I build_lld_rwd01.py <repo root>"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_late_lib as LIB

BE, IN = "BE", "IN"
S = []


def T(*n):
    return ", ".join(f"TBD-RWD01-{x:02d}" for x in n) + " (TBD-Future)"


def sl(no, title, rows, steps, **kw):
    d = dict(no=no, title=title, rows=rows, steps=steps)
    d.update(kw)
    S.append(d)


A = "apps/admin-api/src/"
C = "apps/customer-api/src/"
L = "libs/rewards/src/"

# ------------------------------------------------------------------ 1 tiers
sl(1, "Tenant Administrator sets the three reward tiers", [
 (A + "controllers/rewards/reward-tier.controller.ts", "RewardTierController", "list, save", "01,02,12", BE, "", False, T(1, 2)),
 (A + "dtos/rewards/save-reward-tier.dto.ts", "SaveRewardTierDto", "rules (type, value, validity days, funding note)", "12", BE, "", False, T(2)),
 (A + "transformer/reward-tier.transformer.ts", "RewardTierTransformer", "toBody", "", BE, "", False, T(1, 2)),
 (L + "services/reward-tier.service.ts", "RewardTierService", "list, save, rewardOf", "01,02", BE, "The grant service reads the reward of a tier with rewardOf(tier) at the moment of earning.", False, T(1, 2)),
 (L + "models/reward-tier.model.ts", "RewardTierModel", "(table reward_tier, extends BaseModel)", "02", BE, "", False, T(1, 2)),
 (L + "repositories/reward-tier/", "RewardTierRepository", "list, find, upsert", "02", BE, "", False, T(1, 2)),
 (L + "enums/reward-type.enum.ts", "RewardType", "(points, discount, free service, other)", "", BE, "", False, T(2)),
 (L + "errors/tier-not-found.exception.ts", "TierNotFoundException", "toBody", "02", BE, "", False, T(2)),
 ("config/reward-defaults.ts", "RewardDefaults", "validityDays, tierCount", "", BE, "Platform default (90 days) used only when a tenant types no validity", False, T(2)),
 ("seeds/tenant-sample-rewards.ts", "TenantSampleRewardsSeed", "apply", "", BE, "", False, T(2)),
 ("migrations/20261230_create_reward_tier.ts", "CreateRewardTierMigration", "up, down", "", BE, "", False, T(1, 2)),
 ("tests/api/platform-neutrality.spec.ts", "PlatformNeutralitySpec", "assertNoDefaultOffer, assertNoPlatformFunding", "", BE, "", False, "none"),
], [
 ("RewardTierController.save", "1 Route needs the permission rewards.tiers.manage (RequirePermission; **RouteGuard refuses any caller without the role Tenant Administrator and writes the refusal**). 2 The tier comes from the path and is checked 1 to 3 (StrictValidationPipe with SaveRewardTierDto). 3 Call RewardTierService.save. 4 Return through RewardTierTransformer.", "RewardTierService.save, RouteGuard.canActivate"),
 ("RewardTierService.save", "1 Tenant from TenantContext.requireTenant (never from the request). 2 RewardTierRepository.find(tier): a tier id of another tenant is not found (TierNotFoundException, 404). 3 Validate type, value (a number at or above 0 for points and discount; none for other), validity (whole number above 0; RewardDefaults.validityDays when empty). 4 Upsert; a change affects only customers who earn later (the grant copies the values). 5 RewardAuditRecorder.record(tier created or changed). {blue}Type other stores a tenant-written description and no automatic value (P-9).{/blue}", "RewardTierRepository.upsert, RewardAuditRecorder.record (slice 11)"),
 ("RewardTierService.list", "Read the tenant's three tiers; a tier never set is returned as not set. A fourth tier or a changed stage condition cannot be created: the condition is fixed in TierConditionPolicy (slice 2).", "RewardTierRepository.list"),
 ("TenantSampleRewardsSeed.apply", "Load the tenant's own sample values (points, discount, free service) as tenant configuration marked as the tenant's proposal; never as platform defaults.", "RewardTierRepository.upsert"),
], calls=[("RequirePermission", "forRoute", "rewards.tiers.manage"), ("StrictValidationPipe", "transform", "tier and fields"), ("AuditWriter", "recordRefusal", "security-log entry on refusal"), ("TenantContext", "requireTenant", "tenant from the verified caller")],
   note="The platform provider's staff reach these routes through the same guards (a platform operator is a caller like any other); `PlatformNeutralitySpec` proves that the platform creates, pays and funds no offer.")

# ------------------------------------------------------------------ 2 grant
sl(2, "A tier is granted once when a stage is completed", [
 (L + "services/reward-tier-grant.service.ts", "RewardTierGrantService", "grant, grantFor", "10", BE, "", False, T(3)),
 (L + "policies/tier-condition.policy.ts", "TierConditionPolicy", "conditionOf, isMet", "", BE, "", False, T(3)),
 (L + "ports/stage-progress-reader.port.ts", "StageProgressReaderPort", "stagesCompleted, assessmentPassed", "", BE, "Implemented by the learning and assessment libraries.", False, T(3)),
 (L + "ports/stage-progress-reader.fakes.ts", "InMemoryStageProgressReader", "seed, stagesCompleted, assessmentPassed", "", BE, "", False, T(3)),
 (L + "interfaces/stage-completed-event.interface.ts", "StageCompletedEvent", "(interface: tenantId, customerId, stage, completedAt, eventKey)", "", BE, "The programme epic writes it to the outbox when a stage is completed.", False, T(3)),
 ("apps/background-worker/src/processors/stage-completed.processor.ts", "StageCompletedProcessor", "handle", "10", BE, "", False, T(3)),
 (L + "models/tier-grant.model.ts", "TierGrantModel", "(table tier_grant, extends BaseModel)", "10", BE, "", False, T(3)),
 (L + "repositories/tier-grant/", "TierGrantRepository", "find, insert", "10", BE, "", False, T(3)),
 (L + "errors/tier-not-earned.exception.ts", "TierNotEarnedException", "toBody", "", BE, "", False, T(3)),
 (L + "errors/grant-failed.exception.ts", "GrantFailedException", "toBody", "10", BE, "", False, T(3)),
 ("migrations/20261230_create_tier_grant.ts", "CreateTierGrantMigration", "up, down", "10", BE, "", False, T(3)),
 ("tests/api/tier-grant-atomic.spec.ts", "TierGrantAtomicSpec", "assertAllOrNothing, assertRepeatNoSecondEffect, assertNotEarnedNothingCreated", "10", BE, "", False, T(3)),
], [
 ("StageCompletedProcessor.handle", "Called by OutboxDispatcher for the effect name stage.completed. Sets TenantContext.run(event.tenantId), calls RewardTierGrantService.grant for each tier the stage can earn. An error leaves the outbox entry to be retried.", "OutboxDispatcher.dispatch, TenantContext.run, RewardTierGrantService.grant"),
 ("RewardTierGrantService.grant", "1 TierConditionPolicy.isMet(tier, StageProgressReaderPort): Tier 1 Awareness completed; Tier 2 Awareness and Education; Tier 3 all three with the assessment passed. Not met: write the entry and stop (TierNotEarnedException, nothing created). 2 TierGrantRepository.find(customer, tier): found, return it unchanged. **3 TransactionHelper.run: insert the grant (value and validity copied from RewardTierService.rewardOf), then CouponIssueService.issue (reward type discount or free service) or LoyaltyCreditService.queueCredit (points), then RewardAuditRecorder.record; if any step fails nothing is kept (GrantFailedException).** 4 The unique key (customer, tier) makes a repeated event harmless.", "TierConditionPolicy.isMet, TierGrantRepository.find, TierGrantRepository.insert, CouponIssueService.issue (slice 4), LoyaltyCreditService.queueCredit (slice 8), TransactionHelper.run"),
], calls=[("TransactionHelper", "run", "grant, coupon and credit request in one unit"), ("OutboxDispatcher", "dispatch", "delivers stage.completed after the programme transaction commits"), ("OutboxWriter", "add", "used by the programme epic to write the event"), ("TenantContext", "run", "tenant of the event"), ("ActionFailedException", "toBody", "rollback signal from run")],
   cites=[("Stage completion data (libs/learning) and the stage.completed event writer", "LLD-EPIC-CUS-03 (to come)", "InMemoryStageProgressReader; tests write the event directly", "Raises the event; API-PRG-06 only reads completion"),
          ("Assessment pass result (libs/assessment)", "LLD-EPIC-CUS-06 (to come)", "InMemoryStageProgressReader", "Tier 3 needs the assessment passed")],
   diagram="""
sequenceDiagram
  participant PR as Programme epic
  participant OB as OutboxDispatcher
  participant SP as StageCompletedProcessor
  participant GS as RewardTierGrantService
  participant TX as TransactionHelper
  participant CI as CouponIssueService
  participant LC as LoyaltyCreditService
  PR->>OB: outbox entry stage.completed (same transaction as the stage)
  OB->>SP: handle(event)
  SP->>GS: grant(customer, tier)
  GS->>GS: find existing grant (return it if present)
  GS->>TX: run
  TX->>GS: insert grant
  alt reward is a coupon
    GS->>CI: issue(grant)
  else reward is points
    GS->>LC: queueCredit(grant)
  end
  TX-->>GS: commit (or roll back everything)
""")

# ------------------------------------------------------------------ 3 definitions
sl(3, "Tenant and dealer administrators define coupons", [
 (A + "controllers/rewards/coupon-definition.controller.ts", "CouponDefinitionController", "list, create, change, deactivate", "01,02,03,12,13", BE, "", False, T(4, 5, 6, 7)),
 (A + "dtos/rewards/create-coupon-definition.dto.ts", "CreateCouponDefinitionDto", "rules (name, type, value, validity, limit, tier)", "12", BE, "", False, T(5)),
 (A + "dtos/rewards/change-coupon-definition.dto.ts", "ChangeCouponDefinitionDto", "rules", "12", BE, "", False, T(6)),
 (A + "dtos/rewards/coupon-definition-query.dto.ts", "CouponDefinitionQueryDto", "rules (sort, filter, page)", "13", BE, "", False, T(4)),
 (A + "transformer/coupon-definition.transformer.ts", "CouponDefinitionTransformer", "toBody", "", BE, "", False, T(4, 5, 6, 7)),
 (L + "services/coupon-definition.service.ts", "CouponDefinitionService", "list, create, change, deactivate", "02,03", BE, "", False, T(4, 5, 6, 7)),
 (L + "policies/dealer-coupon-setting.policy.ts", "DealerCouponSettingPolicy", "assertAllowed", "03", BE, "", False, T(5)),
 (L + "policies/definition-change.policy.ts", "DefinitionChangePolicy", "assertSafeChange", "", BE, "", False, T(6)),
 (L + "constants/coupon-definition-lists.ts", "CouponDefinitionLists", "names (sort and filter)", "13", BE, "", False, T(4)),
 (L + "ports/programme-settings-reader.port.ts", "ProgrammeSettingsReaderPort", "dealersMayDefineCoupons", "", BE, "Implemented by the tenant settings library.", False, T(4)),
 (L + "ports/programme-settings-reader.fakes.ts", "InMemoryProgrammeSettingsReader", "seed, dealersMayDefineCoupons", "", BE, "", False, T(4)),
 (L + "models/coupon-definition.model.ts", "CouponDefinitionModel", "(table coupon_definition, extends BaseModel)", "02,03", BE, "", False, T(4, 5, 6, 7)),
 (L + "repositories/coupon-definition/", "CouponDefinitionRepository", "list, find, insert, update, findForUpdate, incrementIssued", "02,03", BE, "", False, T(4, 5, 6, 7)),
 (L + "errors/dealer-coupons-off.exception.ts", "DealerCouponsOffException", "toBody", "", BE, "", False, T(5)),
 ("migrations/20261230_create_coupon_definition.ts", "CreateCouponDefinitionMigration", "up, down", "", BE, "", False, T(4, 5, 6, 7)),
], [
 ("CouponDefinitionService.create", "1 Tenant and dealer from the caller (TenantContext, RouteGuard.readCaller), never from the body. 2 A Dealer Administrator: DealerCouponSettingPolicy.assertAllowed reads the setting through ProgrammeSettingsReaderPort; off (or missing: read as off) refuses with DealerCouponsOffException (409). 3 Validate the fields; a dealer may link a coupon to any tier the tenant allows ({blue}P-5{/blue}). 4 Insert with the owner (tenant, or the dealer). 5 RewardAuditRecorder.record.", "DealerCouponSettingPolicy.assertAllowed, CouponDefinitionRepository.insert, RewardAuditRecorder.record"),
 ("CouponDefinitionService.change", "1 **The caller must hold the permission rewards.coupons.define (Dealer Staff do not).** 2 Find the definition through the repository: the tenant filter and, for a dealer caller, the dealer condition apply, so a definition of dealer D2 or tenant B is not found. 3 DefinitionChangePolicy.assertSafeChange: value, validity and tier cannot be changed after coupons are issued (the change would alter issued coupons); name, limit upward and active may change. 4 Update, audit.", "CouponDefinitionRepository.find, DefinitionChangePolicy.assertSafeChange"),
 ("CouponDefinitionService.list", "**CouponDefinitionLists.names gives the allowed sort and filter names; SortFilterWhitelist.assertSort and assertFilter refuse any other.** Tenant Administrator: all definitions of the tenant; Dealer Administrator: only the own dealer's.", "CouponDefinitionLists, SortFilterWhitelist"),
 ("CouponDefinitionService.deactivate", "Set active to false; coupons already issued stay valid. A repeat has no second effect (idempotency key on the route).", "CouponDefinitionRepository.update"),
], calls=[("RequirePermission", "forRoute", "rewards.coupons.define"), ("RouteGuard", "readCaller", "role, tenant, dealer from the session"), ("IdempotencyInterceptor", "intercept", "POST routes carry Idempotency-Key"), ("StrictValidationPipe", "transform", "fields of the DTOs")],
   cites=[("Programme settings API-SET-03 and API-SET-04, field 'dealers may define coupons'", "LLD-EPIC-TEN-01 (to come)", "InMemoryProgrammeSettingsReader", "The field is not in the settings yet (P-2); read as off until it is")],
   note="Interpretation to confirm: the PLT-01 `unit` is the dealer for a dealer user, so `BaseModel.forTenant` adds the dealer condition to a table that has a dealer column (point P-4).")

# ------------------------------------------------------------------ 4 issue
sl(4, "One signed coupon per earned tier", [
 (L + "services/coupon-issue.service.ts", "CouponIssueService", "issue", "", BE, "", False, T(8)),
 (L + "services/coupon-code-signer.service.ts", "CouponCodeSigner", "create, verify", "05", BE, "", False, T(8)),
 (L + "models/coupon.model.ts", "CouponModel", "(table coupon, extends BaseModel)", "05", BE, "", False, T(8)),
 (L + "repositories/coupon/", "CouponRepository", "findByCustomerTier, findByCode, insert, lockById, markRedeemed, listForCustomer, listForDealer", "", BE, "The dealer console epic reads coupons of its dealer through listForDealer (its own port DealerCouponSourcePort is implemented on it).", False, T(8)),
 (L + "repositories/shortfall/", "ShortfallRepository", "record, listOpen", "", BE, "", False, T(8)),
 (L + "errors/coupon-limit-reached.exception.ts", "CouponLimitReachedException", "toBody", "", BE, "", False, T(8)),
 (L + "errors/duplicate-issue.exception.ts", "DuplicateIssueException", "toBody", "", BE, "", False, T(8)),
 ("migrations/20261230_create_coupon.ts", "CreateCouponMigration", "up, down", "", BE, "", False, T(8)),
 ("migrations/20261230_create_shortfall.ts", "CreateShortfallMigration", "up, down", "", BE, "", False, T(8)),
 ("tests/api/coupon-forgery.spec.ts", "CouponForgerySpec", "assertChangedCharacterFails, assertChangedValueFails, assertOtherTenantFails, assertNoCreateRoute", "05", BE, "", False, T(8)),
], [
 ("CouponCodeSigner.create", "1 Random part: SecureRandom.token (never a running number, never from a clock). 2 Signing input: tenant id, definition id, expiry and the random part. 3 HmacSigner.sign with the key named coupon-signing from KeyServicePort.getKey. 4 The code is the random part, a dash and the shortened signature, in a letter set without look-alike characters so that it can be typed.", "SecureRandom.token, HmacSigner.sign, KeyServicePort.getKey"),
 ("CouponCodeSigner.verify", "**HmacSigner.verify on the same input: a changed character, a changed value or another tenant's signature fails.** Runs inside FailClosedRunner.run in the check (slice 6).", "HmacSigner.verify"),
 ("CouponIssueService.issue", "1 CouponRepository.findByCustomerTier: found, return it (DuplicateIssueException maps to the first coupon). 2 CouponDefinitionRepository.findForUpdate (row lock); compare issued count with the limit: reached, record a shortfall (ShortfallRepository.record), notice to the Tenant Administrator, no coupon. {blue}The grant is kept in that case (a business outcome, not a failure): decision for the owner, point P-6.{/blue} 3 expiry = now + validity, fixed now; a later settings change does not move it. 4 CouponCodeSigner.create, insert the coupon (state Valid), CouponDefinitionRepository.incrementIssued, audit. Runs inside the grant transaction. **No route creates a coupon.**", "CouponRepository, CouponDefinitionRepository.findForUpdate, CouponCodeSigner.create, RewardAuditRecorder.record"),
], calls=[("HmacSigner", "sign", "short code with a key from the key service"), ("SecureRandom", "token", "unguessable random part"), ("KeyServicePort", "getKey", "coupon-signing key per tenant"), ("TransactionHelper", "run", "runs inside the grant transaction"), ("RouteInventory", "collect", "proves no route creates a coupon")],
   note="The signing function is `HmacSigner` (short code with a key). `DocumentSigner` of the certificate library signs documents; it is not used for a short code (decision recorded in 3.3).")

# ------------------------------------------------------------------ 5 customer reads
sl(5, "Customer reads own tier, coupons and credit status", [
 (C + "controllers/rewards/customer-rewards.controller.ts", "CustomerRewardsController", "get, listCoupons", "04,11,13", BE, "", False, T(9, 10)),
 (C + "dtos/rewards/coupon-list-query.dto.ts", "CouponListQueryDto", "rules (state filter, sort, page)", "13", BE, "", False, T(10)),
 (C + "transformer/customer-coupon.transformer.ts", "CustomerCouponTransformer", "toBody", "04", BE, "", False, T(9, 10)),
 (L + "services/coupon-query.service.ts", "CouponQueryService", "ownRewards, ownCoupons", "04", BE, "", False, T(9, 10)),
 (L + "policies/coupon-state.policy.ts", "CouponStatePolicy", "effectiveState, assertMove", "11", BE, "", False, T(9, 10)),
 (L + "constants/coupon-transitions.ts", "CouponTransitions", "(table: Valid to Redeemed or Expired; both final)", "11", BE, "", False, T(9, 10)),
 ("tests/api/customer-coupon-isolation.spec.ts", "CustomerCouponIsolationSpec", "assertOtherCustomerNotFound, assertExpiredNeverValid", "04,11", BE, "", False, T(9, 10)),
], [
 ("CouponQueryService.ownCoupons", "1 Customer id from RouteGuard.readCaller (the session); **no customer or coupon id is accepted from the request, so another customer's coupon is a 404**. 2 Read own coupons through the tenant-filtered repository. 3 CouponStatePolicy.effectiveState(coupon, now): Expired from the date on every read. 4 Show the code of own coupons only; CustomerCouponTransformer drops every other field.", "RouteGuard.readCaller, CouponRepository.listForCustomer, CouponStatePolicy.effectiveState"),
 ("CouponStatePolicy.assertMove", "**StatusTransitionPolicy.assertAllowed(CouponTransitions, from, to)**: only Valid to Redeemed or Valid to Expired; Redeemed and Expired are final; any other move is refused and the state stays.", "StatusTransitionPolicy.assertAllowed"),
 ("CouponQueryService.ownRewards", "Return the tier grant of the customer and the credit status read through PointsCreditRepository.statusFor(customer): none, on its way, done, or failed (contact the dealer). {blue}Wording and any notice by message are open (P-7).{/blue}", "TierGrantRepository.find, PointsCreditRepository.statusFor (slice 8)"),
], calls=[("RequirePermission", "forRoute", "role Customer"), ("StrictValidationPipe", "transform", "list query"), ("SortFilterWhitelist", "assertSort", "state filter and sort names"), ("RequestLimitsPolicy", "assertWithin", "page size"), ("TransitionTable", "(interface)", "shape of CouponTransitions")],
   cites=[("Customer session (customer sign-in)", "LLD-EPIC-CUS-01 (to come)", "The tests set the caller directly", "Session of the code sign-in")])

# ------------------------------------------------------------------ 6 check
sl(6, "Dealer staff check a coupon code", [
 (A + "controllers/rewards/coupon-check.controller.ts", "CouponCheckController", "check", "03,06,07,17,20", BE, "", False, T(11)),
 (A + "dtos/rewards/check-coupon.dto.ts", "CheckCouponDto", "rules (code shape and length)", "03", BE, "", False, T(11)),
 (A + "transformer/coupon-check.transformer.ts", "CouponCheckTransformer", "toBody", "17", BE, "", False, T(11)),
 (L + "services/coupon-check.service.ts", "CouponCheckService", "check", "06,20", BE, "", False, T(11)),
 (L + "policies/coupon-scope.policy.ts", "CouponScopePolicy", "firstReason", "03", BE, "", False, T(11)),
 (L + "services/failed-check-limiter.service.ts", "FailedCheckLimiter", "assertWithin, recordFailure", "07", BE, "", False, T(11)),
 ("config/coupon-limits.ts", "CouponLimits", "failedChecks (20 in 10 minutes)", "07", BE, "{blue}Suggested numbers{/blue}", False, T(11)),
 (L + "services/coupon-code-masker.service.ts", "CouponCodeMasker", "mask", "17", BE, "", False, T(11)),
 ("libs/common/src/constants/sensitive-field-list.ts", "SensitiveFieldList", "(adds couponCode, loyaltyIdentifier, phone)", "17", BE, "", True, "none"),
 (L + "errors/not-genuine.exception.ts", "NotGenuineException", "toBody", "", BE, "", False, T(11)),
 ("tests/api/coupon-check.spec.ts", "CouponCheckSpec", "assertSafeOnError, assertLimit, assertSuspendedTenantRefused, assertNoFullCodeInLog", "06,07,17,20", BE, "", False, T(11)),
], [
 ("CouponCheckService.check", "1 Tenant, dealer and staff member from the session, never from the body. 2 FailedCheckLimiter.assertWithin (staff session and address). **3 Run the signature check inside FailClosedRunner.run: slow or failing means refuse (the coupon is not treated as valid).** 4 CouponCodeSigner.verify; failure: FailedCheckLimiter.recordFailure and answer 'not genuine' (NotGenuineException, nothing changed). 5 CouponRepository.findByCode (tenant filter; another tenant's coupon is 'not genuine'). 6 CouponScopePolicy.firstReason: expiry, then state, then dealer scope, in that order; return the first reason. 7 Valid: return the value to give and the customer's name; audit with the masked code. **A suspended or offboarded tenant is refused earlier by the global TenantOpenGuard with the standard message; nothing is changed.**", "FailedCheckLimiter, CouponCodeSigner.verify, FailClosedRunner.run, CouponRepository.findByCode, CouponScopePolicy.firstReason, CouponCodeMasker.mask, RewardAuditRecorder.record"),
 ("FailedCheckLimiter.assertWithin", "**RateLimiter.peek(key, rule) with the rule of CouponLimits (20 failed checks in 10 minutes per staff session and per address); over the limit: RateLimitedException (429, clear message) and SecurityEventEmitter.emit('coupon check limit').**", "RateLimiter.peek, SecurityEventEmitter.emit, CouponLimits"),
 ("CouponCodeMasker.mask", "**Show only the last four characters of a code in a log line or an audit field; the other fields in SensitiveFieldList are masked by LogMasker.mask.** The check answer carries no phone number or loyalty identifier; CouponCheckTransformer and ResponseMapper.map limit the fields.", "LogMasker.mask, MaskedLogger.log, ResponseMapper.map"),
 ("CouponScopePolicy.firstReason", "{blue}A tenant coupon is redeemable at any dealer of the tenant until Q-002 is decided; a dealer coupon only at its dealer; reasons: valid, not genuine, expired, already used, not valid at this dealer (P-3).{/blue}", "CouponStatePolicy.effectiveState"),
], calls=[("RequirePermission", "forRoute", "rewards.coupons.check (Dealer Staff, Dealer Administrator)"), ("RouteGuard", "readCaller", "tenant, dealer, staff from the session"), ("RateLimiter", "hit", "recordFailure counts a failure"), ("AuditWriter", "recordRefusal", "security-log entry"), ("PLT02:TenantOpenGuard", "canActivate", "suspended or offboarded tenant")],
   note="The check changes nothing: the coupon state stays as it was. The signature check and the lookup are separate so that a forged code never reaches the database.")

# ------------------------------------------------------------------ 7 redeem
sl(7, "Dealer staff redeem a coupon exactly once", [
 (A + "controllers/rewards/coupon-redeem.controller.ts", "CouponRedeemController", "redeem", "08,19", BE, "", False, T(12)),
 (A + "dtos/rewards/redeem-coupon.dto.ts", "RedeemCouponDto", "rules (code)", "", BE, "", False, T(12)),
 (A + "transformer/coupon-redeem.transformer.ts", "CouponRedeemTransformer", "toBody", "", BE, "", False, T(12)),
 (L + "services/coupon-redemption.service.ts", "CouponRedemptionService", "redeem", "08,11", BE, "", False, T(12)),
 (L + "models/redemption.model.ts", "RedemptionModel", "(table redemption, extends BaseModel)", "08", BE, "", False, T(12)),
 (L + "repositories/redemption/", "RedemptionRepository", "insert, findByCoupon", "08", BE, "", False, T(12)),
 (L + "errors/already-used.exception.ts", "AlreadyUsedException", "toBody", "08", BE, "", False, T(12)),
 ("migrations/20261230_create_redemption.ts", "CreateRedemptionMigration", "up, down", "08", BE, "", False, T(12)),
 ("tests/api/coupon-redeem-race.spec.ts", "CouponRedeemRaceSpec", "assertTwoAtOnceOneWins, assertRoleChangeAppliesNextRequest, assertDeactivatedStaffRefused", "08,19", BE, "", False, T(12)),
], [
 ("CouponRedemptionService.redeem", "1 Repeat the checks of CouponCheckService.check (signature, tenant, expiry, scope). **2 TransactionHelper.run: CouponRepository.lockById (row lock); if the state is still Valid, CouponStatePolicy.assertMove(Valid, Redeemed), CouponRepository.markRedeemed and RedemptionRepository.insert (coupon, dealer, staff member, time, where used) in the same unit; if not Valid, AlreadyUsedException (409 with the date).** 3 RewardAuditRecorder.record in the transaction. 4 The Idempotency-Key makes a repeat return the first result.", "CouponCheckService.check, CouponRepository.lockById, CouponStatePolicy.assertMove, RedemptionRepository.insert, TransactionHelper.run"),
 ("CouponRedeemController.redeem", "**Roles come from PermissionResolver.resolve on every request (no copy kept), so a changed role or dealer applies to the next request and a deactivated staff member is refused.** Dealer, staff and tenant from the session only. IdempotencyInterceptor on the route.", "RouteGuard.canActivate, PermissionResolver.resolve, IdempotencyInterceptor.intercept"),
], calls=[("RequirePermission", "forRoute", "rewards.coupons.redeem"), ("IdempotencyInterceptor", "intercept", "Idempotency-Key"), ("StatusTransitionPolicy", "assertAllowed", "Valid to Redeemed"), ("PLT02:TenantOpenGuard", "canActivate", "suspended tenant")],
   note="{blue}A redemption at a dealer other than the owner of a tenant coupon is allowed (P-3); the record keeps where it was used.{/blue}",
   diagram="""
sequenceDiagram
  participant S1 as Dealer staff A
  participant S2 as Dealer staff B
  participant RS as CouponRedemptionService
  participant TX as TransactionHelper
  participant CR as CouponRepository
  S1->>RS: redeem(code)
  S2->>RS: redeem(code)
  RS->>TX: run (A)
  TX->>CR: lockById (A holds the lock)
  RS->>TX: run (B waits)
  CR-->>TX: state Valid, set Redeemed, insert redemption
  TX-->>S1: commit, value to give
  TX->>CR: lockById (B gets the lock)
  CR-->>TX: state Redeemed
  TX-->>S2: AlreadyUsedException (409, date)
""")

# ------------------------------------------------------------------ 8 credit
sl(8, "Platform stores a points credit and shows its status", [
 (L + "services/loyalty-credit.service.ts", "LoyaltyCreditService", "queueCredit, statusList", "10,17", BE, "", False, T(13, 14)),
 (L + "services/credit-key-builder.service.ts", "CreditKeyBuilder", "build", "10", BE, "", False, T(13)),
 (L + "models/points-credit.model.ts", "PointsCreditModel", "(table points_credit, extends BaseModel)", "10", BE, "", False, T(13, 14)),
 (L + "repositories/points-credit/", "PointsCreditRepository", "insertIfAbsent, findDue, markDone, markFailed, statusFor, listStatus", "10", BE, "", False, T(13, 14)),
 (L + "ports/connector-settings-reader.port.ts", "ConnectorSettingsReaderPort", "read", "", BE, "Implemented on TenantConnectorSettingsReader.read of LLD-EPIC-INT-02 (address, key name, adapter).", False, T(13)),
 (L + "ports/connector-settings-reader.fakes.ts", "InMemoryConnectorSettingsReader", "seed, read", "", BE, "", False, T(13)),
 (A + "controllers/rewards/credit-status.controller.ts", "CreditStatusController", "list", "", BE, "", False, T(14)),
 (A + "dtos/rewards/credit-status-query.dto.ts", "CreditStatusQueryDto", "rules (status, page)", "", BE, "", False, T(14)),
 (A + "transformer/credit-status.transformer.ts", "CreditStatusTransformer", "toBody", "17", BE, "", False, T(14)),
 (L + "errors/duplicate-credit.exception.ts", "DuplicateCreditException", "toBody", "", BE, "", False, T(13)),
 ("migrations/20261230_create_points_credit.ts", "CreatePointsCreditMigration", "up, down", "10", BE, "", False, T(13, 14)),
 ("tests/api/credit-queue.spec.ts", "CreditQueueSpec", "assertStoredBeforeCall, assertRepeatNoSecondCredit, assertStatusHasNoPersonalData", "10,17", BE, "", False, T(13, 14)),
], [
 ("LoyaltyCreditService.queueCredit", "1 Called inside the grant transaction (slice 2). 2 CreditKeyBuilder.build(tenant, customer, tier): a fixed key per customer and tier (HmacSigner.sign over the three values). 3 PointsCreditRepository.insertIfAbsent(status pending, key): on a repeat the first credit is returned and nothing changes. 4 If the tenant has no connector (ConnectorSettingsReaderPort.read finds none) the credit stays pending and a notice for the Tenant Administrator is added with OutboxWriter.add. 5 Otherwise nothing is sent here: PointsCreditRetryService sends (slice 9). **The key is stored before any call is made.**", "CreditKeyBuilder.build, PointsCreditRepository.insertIfAbsent, ConnectorSettingsReaderPort.read, OutboxWriter.add"),
 ("LoyaltyCreditService.statusList", "Return credit rows for the Tenant Administrator with status, tries and time only. **CreditStatusTransformer never carries the phone number or the full loyalty identifier; LogMasker.mask covers the log line.**", "PointsCreditRepository.listStatus, LogMasker.mask"),
], calls=[("HmacSigner", "sign", "credit key"), ("TransactionHelper", "run", "queueCredit runs inside the grant transaction"), ("RequirePermission", "forRoute", "rewards.credits.read (Tenant Administrator)"), ("SortFilterWhitelist", "assertFilter", "status filter"), ("LogMasker", "mask", "no personal value in a log line")],
   cites=[("Tenant connector settings (address and key name)", "LLD-EPIC-INT-02 (written)", "InMemoryConnectorSettingsReader", "Settings of the loyalty connector per tenant")])

# ------------------------------------------------------------------ 9 retry job
sl(9, "Pending credits are retried without crediting twice", [
 (L + "services/points-credit-retry.service.ts", "PointsCreditRetryService", "runDue, sendOne, applyResult", "09,14", BE, "", False, T(15)),
 ("apps/background-worker/src/jobs/points-credit.job.ts", "PointsCreditJob", "run", "09", BE, "", False, T(15)),
 ("config/loyalty-settings.ts", "LoyaltySettings", "maxTries (5), callTimeout", "14", BE, "{blue}5 tries with growing waits{/blue}", False, T(15)),
 ("tests/api/points-credit-repeat.spec.ts", "PointsCreditRepeatSpec", "assertSentTwiceCreditedOnce, assertTimeoutKeepsPending, assertLimitMarksFailed", "09,14", BE, "", False, T(15)),
], [
 ("PointsCreditJob.run", "Registered with SchedulerJobs.register (every minute) and started as a short task by the scheduler; calls PointsCreditRetryService.runDue and ends. The job holds the credit key; it never creates one.", "SchedulerJobs.register (LLD-EPIC-PLT-02), PointsCreditRetryService.runDue"),
 ("PointsCreditRetryService.runDue", "1 PointsCreditRepository.findDue(now): pending credits whose next try time has come. 2 For each, sendOne. 3 A done credit is never selected again. 4 Per credit errors are caught so one failure does not stop the run; the run can be repeated and resumed.", "PointsCreditRepository.findDue, PointsCreditRetryService.sendOne"),
 ("PointsCreditRetryService.sendOne", "**1 LoyaltyPort.credit(request with the stored key) through OutsideCallClient (time limit from LoyaltySettings; growing waits by RetryPolicy.nextDelay; CircuitBreaker.allow), so a slow or down loyalty system never blocks the platform.** 2 Applied: markDone. 3 Timeout: count the try, next try time = RetryPolicy.nextDelay. 4 After LoyaltySettings.maxTries: markFailed, notice to the Tenant Administrator, RewardAuditRecorder.record. 5 **The same key on every try: the loyalty side, the stored status and the unique key make a second credit harmless.**", "LoyaltyPort.credit (slice 10), RetryPolicy.canRetry, RetryPolicy.nextDelay, PointsCreditRepository, RewardAuditRecorder.record"),
], calls=[("OutsideCallClient", "call", "every call to the loyalty system"), ("RetryPolicy", "nextDelay", "growing waits"), ("RetryPolicy", "canRetry", "limit of tries"), ("CircuitBreaker", "allow", "breaker per target"), ("TransactionHelper", "run", "result and status together"), ("PLT02:SchedulerJobs", "register", "timed job")])

# ------------------------------------------------------------------ 10 connector
sl(10, "Loyalty connector port with a first adapter and a signed callback", [
 ("libs/loyalty/src/ports/loyalty.port.ts", "LoyaltyPort", "credit, statusOf", "", BE, "The rewards epic calls credit(request) and nothing else; another loyalty programme is a new adapter.", False, T(16)),
 ("libs/loyalty/src/adapters/http-loyalty.adapter.ts", "HttpLoyaltyAdapter", "credit, statusOf", "15", BE, "", False, T(16)),
 ("libs/loyalty/src/services/loyalty-adapter-factory.service.ts", "LoyaltyAdapterFactory", "forTenant", "15", BE, "", False, T(16)),
 ("libs/loyalty/src/services/loyalty-target-resolver.service.ts", "LoyaltyTargetResolver", "targetFor", "15", BE, "", False, T(16)),
 ("libs/loyalty/src/ports/loyalty.fakes.ts", "InMemoryLoyalty", "credit, statusOf, failNext, answerLate", "", BE, "Stand-in for tests and while access to the programme is awaited (Q-005).", False, T(16)),
 ("libs/loyalty/src/errors/connector-not-configured.exception.ts", "ConnectorNotConfiguredException", "toBody", "", BE, "", False, T(16)),
 ("apps/public-api/src/controllers/rewards/credit-callback.controller.ts", "CreditCallbackController", "receive", "16", BE, "", False, T(16)),
 ("apps/public-api/src/dtos/rewards/credit-callback.dto.ts", "CreditCallbackDto", "rules (key, status, timestamp)", "16", BE, "", False, T(16)),
 (L + "services/credit-callback.service.ts", "CreditCallbackService", "accept", "16", BE, "", False, T(16)),
 ("config/public-routes.ts", "PublicRoutes", "(one line added: POST /api/public/v1/rewards/credits/callback, signed)", "16", BE, "", True, T(16)),
 ("config/outside-addresses.ts", "OutsideAddresses", "(loyalty target name per tenant, set by the Tenant Administrator or the platform provider only)", "15", BE, "", True, T(16)),
 ("tests/api/loyalty-callback.spec.ts", "LoyaltyCallbackSpec", "assertUnsignedRefused, assertOldRefused, assertReplayRefused, assertUserAddressNeverFetched", "15,16", BE, "", False, T(16)),
], [
 ("LoyaltyAdapterFactory.forTenant", "Choose the adapter by the tenant's connector setting (rule T3); no connector: ConnectorNotConfiguredException, the credit stays pending. {blue}The adapter follows the connector framework of the integrations epic (FR-052) once it exists; until then this factory is the registry.{/blue}", "ConnectorSettingsReaderPort.read"),
 ("LoyaltyTargetResolver.targetFor", "**Return the target name for the tenant from the configured settings only; OutsideCallClient.call receives the target name, never an address typed by a user; AddressAllowList.assertAllowed checks the configured address; the key comes from KeyServicePort.getKey (per tenant, never in code, answers or logs).**", "AddressAllowList.assertAllowed, KeyServicePort.getKey, OutsideCallClient.call"),
 ("CreditCallbackController.receive", "1 Route is public but carries SignatureGuard: **signature, timestamp and replay record are checked before the body is read (SignatureGuard, ReplayGuard.checkAndRemember); unsigned, old or repeated calls are refused (BadSignatureException, 401, nothing changes).** 2 The tenant comes from the key id of the signature (TenantResolverPort.resolveFromKeyId), not from the body. 3 CreditCallbackService.accept finds the credit by key and marks it done or failed. 4 Never log the key, the identifier or the signature.", "SignatureGuard.canActivate, ReplayGuard.checkAndRemember, SignatureVerifier.verify, TenantResolverPort.resolveFromKeyId (LLD-EPIC-PLT-02), CreditCallbackService.accept"),
], calls=[("OutsideCallClient", "call", "all calls to the loyalty system"), ("AddressAllowList", "assertAllowed", "configured address only"), ("KeyServicePort", "getKey", "signing and call keys per tenant"), ("SignatureGuard", "canActivate", "on the callback route"), ("PLT02:TenantResolverPort", "resolveFromKeyId", "tenant of a public callback"), ("MaskedLogger", "log", "no key, identifier or signature in a line")],
   cites=[("ConnectorFactory.forTenant, TenantConnectorSettingsReader.read (libs/integrations)", "LLD-EPIC-INT-02 (written, slices 1 and 2)", "LoyaltyAdapterFactory used directly", "Loyalty is a connector kind; the factory registers with the connector framework (FR-052)"),
          ("apps/public-api app and its start-up", "LLD-EPIC-INT-01 (written; the app is added later)", "The controller is mounted in a test module", "The public API app is created by the integrations epic")],
   note="How the platform reaches the loyalty programme (service or file) is open (Q-005, P-3 of the epic); the platform side is one port. The conversation chat is not involved.")

# ------------------------------------------------------------------ 11 audit
sl(11, "Reward events are written to the audit log", [
 (L + "services/reward-audit-recorder.service.ts", "RewardAuditRecorder", "record", "18", BE, "Used by every service of this epic.", False, "none"),
 (L + "constants/reward-audit-events.ts", "RewardAuditEvents", "names", "18", BE, "", False, "none"),
 ("tests/api/reward-audit.spec.ts", "RewardAuditSpec", "assertEveryEventWritten, assertCodeAndIdentifierMasked", "18", BE, "", False, "none"),
], [
 ("RewardAuditRecorder.record", "1 Check the event name is in RewardAuditEvents.names (tier created or changed, tier granted, coupon defined or changed, coupon issued, redeemed or refused, points credit sent, retried, done or failed). 2 Mask the coupon code (CouponCodeMasker.mask) and the loyalty identifier (LogMasker.mask). **3 AuditWriter.record in the caller's transaction: the entry is part of the action, and a failed entry rolls the action back (AuditWriteFailedException); the chain keeps past entries from being changed unnoticed.**", "AuditWriter.record, LogMasker.mask, CouponCodeMasker.mask"),
], calls=[("AuditChainVerifier", "verify", "past entries cannot be changed unnoticed"), ("AuditContextBuilder", "fromRequest", "who, tenant, dealer, time")],
   note="Reuse, do not rebuild: this slice only adds the event names and the masking of this epic to the shared writer.")

# ------------------------------------------------------------------ 12 test pack
sl(12, "Rewards access-control and isolation test pack", [
 ("tests/rbac/rewards-restricted-actions.ts", "RewardsRestrictedActions", "list (route, roles allowed, roles refused)", "01,02,03,04,19,20", BE, "", False, "none"),
 ("tests/rbac/rewards-rbac.spec.ts", "RewardsRbacSpec", "runMatrix, crossTenant, crossDealer, crossCustomer, suspendedTenant", "01,02,03,04,19,20", BE, "", False, "none"),
], [
 ("RewardsRbacSpec.runMatrix", "Build the matrix of routes by roles from RewardsRestrictedActions (Tenant Administrator, Dealer Administrator, Dealer Staff, Customer, platform operator, no role); RbacMatrix.forEachRestrictedAction calls each cell as every other role and expects the standard refusal.", "RbacMatrix.forEachRestrictedAction"),
 ("RewardsRbacSpec.crossTenant", "TenancyProbe.crossTenantRead and crossTenantWrite for tier, definition, coupon, redemption and credit; the cross-dealer and cross-customer id cases; a suspended tenant (needs TenantOpenGuard).", "TenancyProbe.crossTenantRead, TenancyProbe.crossTenantWrite"),
], calls=[("RbacMatrix", "forEachRestrictedAction", "matrix of routes by roles"), ("TenancyProbe", "crossTenantRead", "cross-tenant reads"), ("TenancyProbe", "crossTenantWrite", "cross-tenant writes"), ("RouteInventory", "assertGuardedOrPublic", "every route of the epic is guarded or public")],
   note="Test-pack story: no build hours. It proves the shared controls for this epic and does not test them again in general.")

# ------------------------------------------------------------------ controls
CTRL = {
 1: (1, "RewardTierController", "save", ["RequirePermission.forRoute", "RouteGuard.canActivate", "AuditWriter.recordRefusal"], None),
 2: (1, "RewardTierRepository", "find", ["BaseModel.forTenant", "TenantContext.requireTenant"], None),
 3: (3, "CouponDefinitionService", "change", ["RequirePermission.forRoute", "BaseModel.forTenant", "RouteGuard.canActivate"], None),
 4: (5, "CouponQueryService", "ownCoupons", ["RouteGuard.readCaller", "BaseModel.forTenant"], None),
 5: (4, "CouponCodeSigner", "verify", ["HmacSigner.sign", "HmacSigner.verify", "SecureRandom.token", "KeyServicePort.getKey"], None),
 6: (6, "CouponCheckService", "check", ["FailClosedRunner.run"], None),
 7: (6, "FailedCheckLimiter", "assertWithin", ["RateLimiter.peek", "RateLimiter.hit", "SecurityEventEmitter.emit"], None),
 8: (7, "CouponRedemptionService", "redeem", ["TransactionHelper.run", "IdempotencyInterceptor.intercept"], None),
 9: (9, "PointsCreditRetryService", "sendOne", ["RetryPolicy.canRetry", "RetryPolicy.nextDelay"], None),
 10: (2, "RewardTierGrantService", "grant", ["TransactionHelper.run", "IdempotencyInterceptor.intercept"], None),
 11: (5, "CouponStatePolicy", "assertMove", ["StatusTransitionPolicy.assertAllowed"], None),
 12: (1, "SaveRewardTierDto", "rules", ["StrictValidationPipe.transform"], None),
 13: (3, "CouponDefinitionLists", "names", ["SortFilterWhitelist.assertSort", "SortFilterWhitelist.assertFilter"], None),
 14: (9, "PointsCreditRetryService", "runDue", ["OutsideCallClient.call", "RetryPolicy.nextDelay", "CircuitBreaker.allow"], None),
 15: (10, "LoyaltyTargetResolver", "targetFor", ["OutsideCallClient.call", "AddressAllowList.assertAllowed", "KeyServicePort.getKey"], None),
 16: (10, "CreditCallbackController", "receive", ["SignatureGuard.canActivate", "ReplayGuard.checkAndRemember", "SignatureVerifier.verify", "PLT02:TenantResolverPort.resolveFromKeyId"], None),
 17: (6, "CouponCodeMasker", "mask", ["LogMasker.mask", "MaskedLogger.log", "ResponseMapper.map"], None),
 18: (11, "RewardAuditRecorder", "record", ["AuditWriter.record", "AuditChainVerifier.verify"], None),
 19: (7, "CouponRedeemController", "redeem", ["RouteGuard.canActivate", "PermissionResolver.resolve"], None),
 20: (6, "CouponCheckService", "check", ["PLT02:TenantOpenGuard.canActivate", "SessionEnd.end"], None),
}

CFG = dict(
    epic="RWD01", epic_id="EPIC-RWD-01", title="Rewards, coupons and points",
    stories_path="docs/modules/RWD/stories/EPIC-RWD-01-rewards-coupons-points/stories.json",
    out="docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md",
    phase_short="later phase (designed now behind ports; built when the later-phase scope is released)",
    slices=S, controls=CTRL,
    purpose="This is the Low-Level Design of **EPIC-RWD-01**. It designs the three reward tiers set by the tenant, the grant of a tier once when a stage is completed, the coupon definitions, the signed coupon, the customer's own view, the check and the single redemption at the dealer, the points credit with its retry and the loyalty connector, the audit events and the isolation test pack. The epic is **later phase and has no screen**; every contract is TBD-Future, so each class sits behind a port with a stand-in and nothing blocks. The security controls are **reused** from LLD-EPIC-PLT-01; the tenant guard, the resolver and the job base come from LLD-EPIC-PLT-02.",
    sec1=[
     ("Stories", "12 (US-RWD01-001 to 012): 10 Backend, 2 Integration (loyalty connector, test pack); no Frontend story"),
     ("Epic criteria", "20 security criteria (AC-SEC-RWD01-X-01 to 20, numbered here by their last two digits), all placed in section 7a and in a slice; A05 and A06 shown as N/A with a reason"),
     ("Contracts", "None in the contract files. Owns 16 assumed contracts TBD-RWD01-01 to 16 (admin routes, customer routes, one public signed callback, three internal hand-offs and one job); the contract file is extended in the next round (P-1 of the epic)"),
     ("Screens", "None (no wireframe, no high-fidelity page)"),
     ("Sources read", "The epic and its stories; LLD-EPIC-PLT-01 (reuse register) and LLD-EPIC-PLT-02 (tenant guard, resolver, queue and job base); the project structure v0.6; the back-end starter; the HLD v3"),
    ],
    approach=[
     "**Reuse first.** Role guard, tenant filter, validation, audit, signing, rate limit, masking, outside-call rules and the transaction helper are the classes of LLD-EPIC-PLT-01; this epic calls them (section 3.4) and writes only the rewards rules.",
     "**One owner per contract.** The story that owns a contract owns its controller and service: tiers (story 1), grant (2), definitions (3), issue (4), customer read (5), check (6), redeem (7), credit (8), retry job (9), connector and callback (10).",
     "**Ports for what others own.** Stage progress, programme settings and connector settings are reached through ports with in-memory stand-ins (TBD-Future). The loyalty programme is behind `LoyaltyPort` (rule T3).",
     "**One unit of work.** Grant, coupon and credit request are written in one transaction; a repeat is recognised by a stored key, not by timing.",
     "**Nothing tenant-specific in code** (rule T4): reward values, validity, limits and funding notes are tenant data; the sample values are a seed marked as the tenant's proposal.",
     "**Thin controllers**, one service per story, small classes (250 and 30 lines).",
     "**The conversation chat is a separate code base** and is not touched here.",
    ],
    reg_src=[
     ("backend/libs/rewards", "Not in the scaffold (planned as a later lib in structure v0.6, section 3.3)", "Add", "Home of all rewards rules (domain layer, above certificates)"),
     ("backend/libs/loyalty", "Not in the scaffold (planned, port and adapter per rule T3)", "Add", "Technical lib: `LoyaltyPort`, adapter, factory. The layer list of rule B3 does not name it (point P-2)"),
     ("backend/apps/admin-api, customer-api", "`main.ts`, `module.ts`, empty folders with `.gitkeep`", "Keep, extend", "`controllers/rewards/` in both (rule B15), `dtos/rewards/`, `transformer/`"),
     ("backend/apps/public-api", "Not in the scaffold (later app)", "Add (owner: integrations epic)", "Only the signed callback route is placed here; stand-in: a test module"),
     ("backend/apps/background-worker", "`main.ts`, `module.ts`, `services/.gitkeep`", "Keep, extend", "`processors/stage-completed.processor.ts`, `jobs/points-credit.job.ts`"),
     ("backend/config/", "Only `.gitkeep` (PLT-01 and PLT-02 add files)", "Extend", "New: `reward-defaults.ts`, `coupon-limits.ts`, `loyalty-settings.ts`; lines in `public-routes.ts` and `outside-addresses.ts`"),
     ("backend/migrations/, seeds/", "Only `.gitkeep`", "Extend", "Eight migrations and one seed (section 5)"),
     ("backend/libs/common sensitive field list", "Created by PLT-01 slice 11", "Extend", "Three field names added (a permitted extension in the PLT-01 register)"),
     ("backend/tests/api, rbac", "Only `.gitkeep`", "Extend", "Specs per slice; the matrix of slice 12"),
     ("frontend/", "Not touched", "Keep", "No screen"),
    ],
    platform_domain="Everything is **domain** (rewards, loyalty) except `LoyaltyPort` and its adapters, which are technical (rule T3). No platform class is added or changed. Two small extensions of platform constants (sensitive field names, public route lines) use the extension points that the PLT-01 register names.",
    hints=[
     ("RewardTierService (stories 1 and 2)", "RewardTierService (config) and RewardTierGrantService (grant)", "Two jobs, two classes, each within the limits"),
     ("CouponCodeSigner (libs/rewards, libs/security)", "CouponCodeSigner in libs/rewards; signing by HmacSigner of libs/common", "Layer rule B3; `libs/security` is the top layer and rewards sits below it"),
     ("CouponRedemptionService (check part and redeem)", "CouponCheckService (story 6) and CouponRedemptionService (story 7)", "Split by contract owner"),
     ("Signing function the certificate uses", "HmacSigner (short code with a key), not DocumentSigner", "DocumentSigner signs documents; a coupon is a short code"),
     ("PointsCreditJob (apps/worker)", "PointsCreditJob in apps/background-worker/jobs", "There is no `apps/worker`; rule B11"),
     ("LoyaltyPort and the first adapter (libs/loyalty)", "LoyaltyPort, HttpLoyaltyAdapter, LoyaltyAdapterFactory", "{blue}Adapter named by its way of reaching the programme (service); a file adapter is added only if the programme gives files (Q-005){/blue}"),
     ("SignatureCheckFailedException, NotFoundException, InvalidTransitionException", "FailClosedRunner (refuse), TierNotFoundException, IllegalTransitionException (PLT-01)", "Reuse the platform error classes; no new exception for these cases"),
     ("ForbiddenException, ValidationException", "AccessDeniedException, ValidationFailedException (PLT-01)", "Names in the PLT-01 register"),
    ],
    diagram="""
flowchart TB
  subgraph APPS["apps: admin-api, customer-api, public-api (callback), background-worker"]
    CTL["RewardTierController, CouponDefinitionController, CouponCheckController, CouponRedeemController, CreditStatusController, CustomerRewardsController, CreditCallbackController"]
    JOB["StageCompletedProcessor, PointsCreditJob"]
  end
  subgraph CORE["application core: libs/core and libs/security (LLD-EPIC-PLT-01, PLT-02)"]
    SEC["RouteGuard, TenantOpenGuard, StrictValidationPipe, IdempotencyInterceptor, SignatureGuard, RateLimiter, FailClosedRunner"]
  end
  subgraph DOM["domain: libs/rewards"]
    SVC["RewardTierService, RewardTierGrantService, CouponDefinitionService, CouponIssueService, CouponCodeSigner, CouponQueryService, CouponCheckService, CouponRedemptionService, LoyaltyCreditService, PointsCreditRetryService, CreditCallbackService, RewardAuditRecorder"]
    REP["repositories: reward-tier, tier-grant, coupon-definition, coupon, shortfall, redemption, points-credit"]
    PRT["ports: StageProgressReaderPort, ProgrammeSettingsReaderPort, ConnectorSettingsReaderPort"]
  end
  subgraph TECH["technical: libs/loyalty, database, audit, messaging, infrastructure, common"]
    LOY["LoyaltyPort, HttpLoyaltyAdapter, LoyaltyAdapterFactory, LoyaltyTargetResolver"]
    PLT["TransactionHelper, OutboxWriter, AuditWriter, OutsideCallClient, HmacSigner, KeyServicePort"]
  end
  APPS --> CORE --> DOM --> TECH
  APPS --> DOM
  PRT -.->|implemented by other epics| DOM
""",
    diagram_note="An arrow means \"may import\". `rewards` imports `loyalty` and the technical libraries, never the other way (B3). The three ports at the left are implemented by other epics; stand-ins exist for the tests.",
    extra_diagrams=[
     ("Coupon life (the lifecycle of this epic)", """
stateDiagram-v2
  [*] --> Valid: CouponIssueService.issue
  Valid --> Redeemed: CouponRedemptionService.redeem
  Valid --> Expired: expiry date passes (worked out on every read)
  Redeemed --> [*]
  Expired --> [*]
"""),
     ("Points credit life", """
stateDiagram-v2
  [*] --> Pending: LoyaltyCreditService.queueCredit
  Pending --> Pending: retry with the same key, growing wait
  Pending --> Done: applied or callback accepted
  Pending --> Failed: tries used up
  Done --> [*]
  Failed --> [*]
"""),
    ],
    fe_text="No front-end file is added. There is no screen in this epic.",
    data_intro="The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Each table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply` in its migration. Tables with a dealer carry `dealer_id`.{/blue}",
    tables=[
     ("reward_tier", "libs/rewards", "id, tenant_id, tier (1 to 3), reward_type, value, validity_days, funding_note, description (type other), updated_at", "Unique on tenant and tier; exactly three tiers", "01, 02, 12"),
     ("tier_grant", "libs/rewards", "id, tenant_id, customer_id, tier, earned_at, reward_type, value, validity_days (copied at earning)", "Unique on tenant, customer and tier; never updated", "10"),
     ("coupon_definition", "libs/rewards", "id, tenant_id, dealer_id (empty for the tenant), name, type, value, validity_days, issue_limit, issued_count, tier, active", "Dealer column makes the dealer filter apply", "01, 02, 03, 12, 13"),
     ("coupon", "libs/rewards", "id, tenant_id, customer_id, tier, definition_id, dealer_id (owner), code (unique), issued_at, expires_at, state", "Unique on tenant, customer and tier; code unique across the platform", "04, 05, 11"),
     ("shortfall", "libs/rewards", "id, tenant_id, definition_id, customer_id, tier, noted_at, told_at", "One per missed coupon", "-"),
     ("redemption", "libs/rewards", "id, tenant_id, coupon_id, dealer_id, staff_id, redeemed_at", "Unique on coupon", "08, 19"),
     ("points_credit", "libs/rewards", "id, tenant_id, customer_id, tier, points, credit_key (unique), status (pending, done, failed), tries, next_try_at, last_try_at", "Unique on credit key; the status has no personal data", "09, 10, 17"),
    ],
    rw=[
     ("001", "reward_tier", "reward_tier, audit_entry"),
     ("002", "reward_tier, stage progress (through a port)", "tier_grant, coupon, points_credit, audit_entry"),
     ("003", "coupon_definition, programme settings (through a port)", "coupon_definition, audit_entry"),
     ("004", "coupon_definition", "coupon, coupon_definition (issued_count), shortfall, audit_entry"),
     ("005", "coupon, tier_grant, points_credit (status only)", "none"),
     ("006", "coupon, redemption", "failed-check counters (cache), audit_entry"),
     ("007", "coupon", "coupon (state), redemption, audit_entry"),
     ("008", "connector settings (through a port)", "points_credit, outbox_entry"),
     ("009", "points_credit", "points_credit, audit_entry"),
     ("010", "connector settings, points_credit", "points_credit, replay records (cache)"),
     ("011", "none", "audit_entry"),
     ("012", "none (reads and writes only through the routes)", "none"),
    ],
    slices_intro="This epic has no screens, so a **slice is one story** with its classes. {n} slices, {files} files (sub-tasks), {classes} classes. Sub-task kinds: **BE** back-end and test code ({be}), **FE** front-end ({fe}), **IN** infrastructure or document ({inn}). A migration is listed as a class named `<Name>Migration` so that it has an ID. The back-end slices are built when the later-phase scope is released; the design is fixed now. A class is planned within 250 lines and a method within 30 lines.",
    contracts=[
     ("TBD-RWD01-01, 02 tiers (GET, PUT)", "US-RWD01-001", "RewardTierController (slice 1)"),
     ("TBD-RWD01-03 stage.completed to grant (internal)", "US-RWD01-002", "StageCompletedProcessor, RewardTierGrantService (slice 2)"),
     ("TBD-RWD01-04 to 07 coupon definitions (GET, POST, PATCH, deactivate)", "US-RWD01-003", "CouponDefinitionController (slice 3)"),
     ("TBD-RWD01-08 tier.granted to issue (internal)", "US-RWD01-004", "CouponIssueService (slice 4)"),
     ("TBD-RWD01-09, 10 customer rewards and coupons", "US-RWD01-005", "CustomerRewardsController (slice 5)"),
     ("TBD-RWD01-11 coupon check", "US-RWD01-006", "CouponCheckController (slice 6)"),
     ("TBD-RWD01-12 coupon redeem", "US-RWD01-007", "CouponRedeemController (slice 7)"),
     ("TBD-RWD01-13 credit request (internal), 14 credit status", "US-RWD01-008", "LoyaltyCreditService, CreditStatusController (slice 8)"),
     ("TBD-RWD01-15 points credit job (internal)", "US-RWD01-009", "PointsCreditJob (slice 9)"),
     ("TBD-RWD01-16 signed credit callback (public)", "US-RWD01-010", "CreditCallbackController (slice 10)"),
     ("Standard error body, Idempotency-Key header", "Contract files, LLD-EPIC-PLT-01", "Used as they are; error codes other than VALIDATION_FAILED are suggested names"),
    ],
    sec_intro="One row per control, grouped under A01 to A10. All {n} security criteria of the epic are here, each once (a criterion used by several stories is placed in the first story that owns it; the others serve it in their own slice). A05 and A06 do not apply and are shown as N/A with the reason. Every control is `Reuse` of the platform classes; nothing new is added to the platform.",
    na={"A05": "no new setting, header or error detail is introduced; headers, the standard error body and the production settings come from the platform (LLD-EPIC-PLT-01 slices 3, 11 and 14)",
        "A06": "no library is added by this epic; coupon signing and random values use the platform classes and the dependency rules of LLD-EPIC-PLT-01 slice 15"},
    new_why={},
    sec_after="The Class.method of a row is the class of this epic that calls the platform class; the platform classes are listed in section 3.4 and in the 'Platform classes called' table of each slice. Criteria used by more than one story: 01 and 02 (stories 1, 3, 12), 03 (3, 6, 12), 04 (5, 12), 10 (2, 8), 11 (5, 7), 12 and 13 (3 and 1 or 5), 17 (6, 8), 19 and 20 (7, 6, 12).",
    needs=[
     ("Stage completion and the stage.completed event", "TBD-Future (CUS-03 LLD to come)", "Slice 2", "`StageProgressReaderPort` and an outbox entry written by the programme epic", "`InMemoryStageProgressReader`; the test writes the event"),
     ("Assessment pass result", "TBD-Future (CUS-06 LLD to come)", "Slice 2", "same port", "same stand-in"),
     ("Programme settings field 'dealers may define coupons'", "TBD-Future (TEN-01); P-2", "Slice 3", "`ProgrammeSettingsReaderPort`", "`InMemoryProgrammeSettingsReader` (off)"),
          ("Loyalty programme access", "External, awaited (Q-005)", "Slices 9, 10", "`LoyaltyPort`", "`InMemoryLoyalty`"),
     ("Connector framework and tenant connector settings (FR-052)", "Written in LLD-EPIC-INT-02", "Slices 8, 10", "`ConnectorSettingsReaderPort` over `TenantConnectorSettingsReader.read`; `LoyaltyAdapterFactory` registers as a connector kind", "`InMemoryConnectorSettingsReader`; factory used directly"),
     ("Public API app", "Written in LLD-EPIC-INT-01; app added later", "Slice 10", "controller in `apps/public-api`", "test module"),
     ("Customer session, staff roles and dealer link", "TBD-Future (CUS-01, STF-01, TEN-02)", "Slices 5, 6, 7", "RouteGuard and PermissionResolver of PLT-01", "InMemoryRolePermissionReader (PLT-01)"),
     ("Tenant guard, tenant resolver, scheduler, outbox", "Confirmed in LLD-EPIC-PLT-02 and LLD-EPIC-PLT-01", "Slices 2, 6, 7, 9, 10", "Section 3.4", "none needed"),
    ],
    others_need="The dealer console epic (EPIC-DLR-01) reads coupons and redemptions for its dealer coupon report and export. **`CouponRepository.listForDealer` and `RedemptionRepository.findByCoupon`** are the read side; DLR-01 reaches them through its own port `DealerCouponSourcePort` (stand-in `InMemoryDealerCouponSource`). {blue}The method `listForDealer` is added to `CouponRepository` by slice 4 of this epic; decision for the owner (P-5).{/blue}",
    risks=[
     ("The dealer filter of PLT-01 is described as a unit filter", "Dealer coupon routes may not be filtered as intended", "Point P-4: confirm unit means dealer, or add a dealer condition to `BaseModel.forTenant`"),
     ("Limit reached with a grant already made", "Customer has a tier and no coupon", "Shortfall record and notice (point P-6)"),
     ("Loyalty programme cannot call back", "Status only by retry", "The retry reads the status through `statusOf`; callback is optional"),
     ("A tenant coupon is redeemable at any dealer", "Business rule not decided (Q-002)", "Scope policy is one class; changing it changes one file"),
    ],
    build=[
     ("1", "Migrations, models, repositories of tiers and definitions; tier and definition services and controllers", "1, 3", "PLT-01 guards, filter, pipe"),
     ("2", "Audit recorder, masker, sensitive field names", "11, 6 (masker)", "PLT-01 slices 11, 12"),
     ("3", "Coupon signer, coupon, issue", "4", "step 1; key service"),
     ("4", "Grant with stage port and stand-in", "2", "steps 1 and 3; PLT-01 outbox"),
     ("5", "Customer read, check, redeem", "5, 6, 7", "step 3"),
     ("6", "Credit store and status; loyalty port, fake and adapter", "8, 10 (port)", "step 4; PLT-01 outside-call client"),
     ("7", "Retry job; callback", "9, 10 (callback)", "step 6; PLT-02 scheduler, resolver"),
     ("8", "Access and isolation pack", "12", "all routes exist"),
    ],
    test_intro="Counted from the stories: {n_st} stories, {n_ac} acceptance criteria ({n_sec} security criteria). The security tests (S) come one per criterion from section 7a; the test pack of slice 12 is the evidence of the guard criteria.",
    tests=lambda c: [
     ("Unit (J)", "Vitest, `*.spec.ts` beside the class", f"{c['logic']} files (one per class with logic)", "test results folder of the module"),
     ("API (P)", "Vitest with supertest, `backend/tests/api`", "13 routes of the 16 contracts (3 are internal hand-offs and a job, tested through the service); one spec per slice", "same"),
     ("Contract (C)", "contract test of the API rules", "0 now (no contract file); 13 when the contract round adds the operations", "same"),
     ("Security (S)", "tests of section 7a, `tests/rbac`, `tests/tenancy`", f"{c['n_sec']} (one per criterion)", "same"),
     ("End-to-end (E)", "Playwright", "0 here (no screen); the check and redeem journey runs against the API", "-"),
     ("UX", "none", "0 (no screen)", "-"),
     ("Workflow (WF-) and integration (IT-) journeys", "owning epics", "WF: earn a tier, receive a coupon, redeem it (slices 2, 4, 5, 7); IT: points credit with a lost answer (slices 8, 9, 10)", "-"),
    ],
    test_after="The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 20 criteria; N: one per refusal row of the steps tables; F: two redemptions at the same moment{/blue}.",
    points=[
     ("P-1", "Contract file has no rewards operations", "Extend `docs/openapi` in the next contract round (as the epic says); the controllers keep the TBD ids until then"),
     ("P-2", "`libs/loyalty` is not in the layer list of rule B3; the setting 'dealers may define coupons' is not in the settings contract", "Add `loyalty` to the technical layer in structure v0.7; add the setting to API-SET-03 and 04"),
     ("P-3", "Where a tenant coupon can be redeemed (Q-002); how the programme is reached (Q-005)", "Any dealer of the tenant until decided; one port, adapters added later"),
     ("P-4", "PLT-01 filters by tenant and unit; is the unit the dealer?", "Yes for dealer users; `BaseModel` declares which column is the unit of a model (`dealer_id`). Owner of PLT-01 confirms"),
     ("P-5", "Dealer coupon report needs a read method on `CouponRepository`", "Add `listForDealer`; DLR-01 uses it through its own port"),
     ("P-6", "Coupon limit reached when the grant is made", "Keep the grant, record a shortfall, tell the administrator (as the story says); owner confirms"),
     ("P-7", "Wording of 'on its way' and any notice by message", "API returns the status only; wording belongs to the screens"),
     ("P-8", "Name match at the counter (customer name only)", "No stronger match is built"),
     ("P-9", "Reward type other", "A tenant-written description and no automatic value"),
    ],
)

if __name__ == "__main__":
    LIB.build(CFG, sys.argv[1])
