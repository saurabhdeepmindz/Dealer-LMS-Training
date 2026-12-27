# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-RWD-01 whose methods the LLD steps tables do not describe.
Run:  python pseudo_rwd01_notes.py   -> writes pseudo_rwd01_notes.json (read by build_pseudo.py --notes).
Later-phase epic: decisions D-19..D-23 are not settled, so every guessed value is marked (suggested) and is listed in
docs/modules/_epic-work/PSEUDO-SUBTASK-NOTES-LATE.md."""
from late_notes_lib import make, write

N, cls = make()

# NOTES-START
# ------------------------------------------------------------------ slice 1: tiers
cls("RewardTierController", "Thin door for the tier routes (list and save). It reads the checked input and calls RewardTierService.",
    list=["Route needs the permission rewards.tiers.manage (RequirePermission); RouteGuard refuses any caller who is not a Tenant Administrator and the refusal is written to the security log.",
          "Call RewardTierService.list; the tenant comes from the session, no tenant or dealer value is read from the request.",
          "Return exactly three entries through RewardTierTransformer.toBody; a tier never set is returned as not set."])
cls("SaveRewardTierDto", "Names and checks the fields of the tier save. Anything not listed is refused.",
    rules=["Declare tier (whole number 1 to 3, taken from the path; any other value is answered 404 as for an unknown tier).",
           "Declare rewardType as one of points, discount, free service, other; refuse the call when it is missing or not one of the four (422, field named).",
           "Declare value as a number of 0 or more (required for points and discount; must be empty for other); a negative or non-numeric value is refused (422).",
           "Declare validityDays as a whole number of 1 or more; when empty RewardTierService fills RewardDefaults.validityDays.",
           "Declare fundingNote as plain text of at most 500 characters and description (type other only) as plain text of at most 500 characters (suggested).",
           "Declare no field for the stage condition and no field for the number of tiers, so that neither can be changed; StrictValidationPipe refuses any unknown field."])
cls("RewardTierTransformer", "Builds the tier answer with the fields of the tenant's own tiers only.",
    toBody=["Return for each tier: tier, rewardType, value, validityDays, fundingNote, description, status (set or not set) and updatedAt.",
            "A tier with no row is returned as status not set with no value; never invent an offer or a sample value (the tenant's own sample values are shown as 'tenant proposal').",
            "Leave out tenant_id and every internal column; pass the list through ResponseMapper.map."])
cls("RewardTierService", rewardOf=[
    "Read the tier row with RewardTierRepository.find(tier) for the tenant from TenantContext.requireTenant.",
    "Return rewardType, value and validityDays of that tier at this moment; a tier never set returns the value 'no reward' (the grant is still recorded).",
    "Return a copy, not the row: the grant stores these values at the time of earning and a later change must not reach it."])
cls("RewardType", "The four reward types a tenant can choose: points, discount, free service, other.",
    todo=["Declare the four values: points, discount, free_service, other; they are stored and returned as these exact words.",
          "Add a helper isAutomatic(type): true for points, discount and free service; false for other (other carries only a tenant-written description, P-9)."])
cls("RewardDefaults", "The platform defaults that are used only when a tenant leaves a value empty.",
    validityDays=["Return 90 (suggested; the number is the default of the story, D-19 not settled). It is read only when the Tenant Administrator typed no validity; it is never an offer."],
    tierCount=["Return 3: the number of tiers is fixed by the platform; no route can add a fourth."])
cls("PlatformNeutralitySpec", "Test that the platform never invents, pays or funds an offer.",
    assertNoDefaultOffer=["Create a tenant with no tier set; call RewardTierController.list as its Tenant Administrator.",
                          "Expect three entries, each with status not set and no value; expect no coupon definition and no points credit to exist for the tenant."],
    assertNoPlatformFunding=["Save a tier as the platform provider's staff (a caller like any other) with a funding note; expect the note to be stored as the tenant's text only.",
                             "Expect no field, table row or audit entry that names the platform as payer of the reward."])
# ------------------------------------------------------------------ slice 2: grant
cls("RewardTierGrantService", grantFor=[
    "Read the earned tier of the customer from the stage-completed event (stage Awareness gives tier 1, Education tier 2, Assessment passed tier 3).",
    "Call grant for that tier and for every lower tier not yet held, in order, inside one call of the processor.",
    "Return the grants made; a tier already held is returned unchanged and counted as no new grant."])
cls("TierConditionPolicy", "Keeps the fixed condition of each tier in one place; the tenant cannot change it.",
    conditionOf=["Return the condition of the tier: tier 1 Awareness finished; tier 2 Awareness and Education finished; tier 3 all three pillars finished with the assessment passed.",
                 "A tier number that is not 1, 2 or 3 is a defect: throw TierNotFoundException."],
    isMet=["Read the stages finished and the assessment result of the customer through StageProgressReaderPort (stagesCompleted, assessmentPassed).",
           "Compare them with conditionOf(tier); return true only when every stage of the condition is finished (and, for tier 3, the assessment is passed).",
           "Return false when the port gives nothing for the customer; never guess a stage as finished."])
cls("StageCompletedEvent", "The message the programme writes to the outbox when a stage is finished.",
    todo=["Declare tenantId, customerId, stage (awareness, education, assessment), completedAt and eventKey (unique per customer and stage).",
          "No name, number or other personal field is part of the message; the processor reads the customer by id only."])
cls("TierGrantAtomicSpec", "Test that a grant, its coupon and its credit request are one unit and repeat safely.",
    assertAllOrNothing=["Seed a customer who earned tier 1; make CouponIssueService.issue fail once (failNext on the stand-in).",
                        "Call RewardTierGrantService.grant; expect GrantFailedException and no row in tier_grant, coupon or points_credit."],
    assertRepeatNoSecondEffect=["Call grant twice for the same customer and tier, and send the same event key twice to the processor.",
                                "Expect one tier_grant row, one coupon and one points credit; the second call returns the first result."],
    assertNotEarnedNothingCreated=["Seed a customer who finished only Awareness; call grant for tier 2.",
                                  "Expect TierNotEarnedException, one audit entry for the refusal and no row in tier_grant, coupon or points_credit."])
# ------------------------------------------------------------------ slice 3: definitions
cls("CouponDefinitionController", "Thin door for the coupon definition routes (list, create, change, deactivate).",
    list=["Route needs rewards.coupons.manage (RequirePermission); RouteGuard accepts a Tenant Administrator or a Dealer Administrator and refuses every other caller with a security-log entry.",
          "Validate the query with CouponDefinitionQueryDto (sort and filter names come from CouponDefinitionLists).",
          "Call CouponDefinitionService.list; the tenant and, for a dealer user, the dealer come from the session; return through CouponDefinitionTransformer."],
    create=["Same permission and guard as list; for a Dealer Administrator the service reads the tenant setting before anything is stored.",
            "Validate the body with CreateCouponDefinitionDto; a 'valid at' value sent by a dealer user is not a field and is refused.",
            "Repeat of the same Idempotency-Key returns the first result (IdempotencyInterceptor); call CouponDefinitionService.create and return the definition through the transformer."],
    change=["Take the definition id from the path (UUID); validate the body with ChangeCouponDefinitionDto.",
            "Call CouponDefinitionService.change; an id of another tenant, or of another dealer for a dealer user, answers 404 as if it did not exist.",
            "Return the changed definition through the transformer."],
    deactivate=["Take the definition id from the path; call CouponDefinitionService.deactivate with the Idempotency-Key.",
                "A repeat on a definition already off returns the same answer; coupons already issued are not touched.",
                "Return the definition with active false through the transformer."])
cls("CreateCouponDefinitionDto", "Names and checks the fields of a new coupon definition.",
    rules=["name: plain text of 2 to 80 characters (suggested limits from the story); refuse markup.",
           "type: percent_off, amount_off or free_service; value: percent 1 to 100, amount 1 or more, none for free service.",
           "validityDays and limit: whole numbers of 1 or more; tier: 1, 2 or 3.",
           "No dealer id, tenant id or 'valid at' field: owner and scope come from the session; StrictValidationPipe refuses unknown fields."])
cls("ChangeCouponDefinitionDto", "Names and checks the fields that may change on a definition.",
    rules=["Declare name, value, validityDays, limit and active with the same rules as CreateCouponDefinitionDto; every field is optional but at least one must be present.",
           "Declare no type, tier or owner field: those cannot change after coupons exist (DefinitionChangePolicy gives the reason).",
           "Unknown fields are refused by StrictValidationPipe."])
cls("CouponDefinitionQueryDto", "Checks the sort, filter and page values of the definition list.",
    rules=["sort and filter names must be on the list in CouponDefinitionLists (SortFilterWhitelist); any other name is refused 422.",
           "page: whole number 1 or more; pageSize: whole number 1 to 50 (suggested maximum); larger values are refused, not cut."])
cls("CouponDefinitionTransformer", "Builds the definition answer with the fields of the contract only.",
    toBody=["Return id, name, type, value, validityDays, limit, issuedCount, tier, active and owner (tenant, or the dealer's name).",
            "Leave out tenant_id and any internal column; pass through ResponseMapper.map."])
cls("DealerCouponSettingPolicy", "Keeps the rule that a dealer may define coupons only when the tenant allows it.",
    assertAllowed=["When the caller is a Dealer Administrator read ProgrammeSettingsReaderPort.dealersMayDefineCoupons for the tenant.",
                   "When the answer is off, or the setting is not yet in the programme settings (P-2), throw DealerCouponsOffException (409 with the reason).",
                   "A Tenant Administrator passes without the check."])
cls("DefinitionChangePolicy", "Keeps the rule that a change must not alter coupons already issued.",
    assertSafeChange=["Read issuedCount of the definition.",
                      "When issuedCount is above 0, accept a change of name, limit (not below issuedCount) and active only; refuse a change of type, value, validityDays or tier with 422 naming the field.",
                      "When nothing has been issued every field of ChangeCouponDefinitionDto may change."])
cls("CouponDefinitionLists", "The names of the sort and filter fields that the definition list accepts.",
    todo=["Sort names: name, type, tier, createdAt; filter names: type, tier, active, owner (suggested list).",
          "Export them as the arrays SortFilterWhitelist.assertSort and assertFilter check against."])
# ------------------------------------------------------------------ slice 4: issue
cls("CouponForgerySpec", "Test that a coupon cannot be forged or created from outside.",
    assertChangedCharacterFails=["Issue a coupon; change one character of its code; call CouponCodeSigner.verify.",
                                 "Expect not genuine for every position of the code that is changed."],
    assertChangedValueFails=["Issue a coupon; build a code with the same random part and a different value or tier.",
                             "Expect the signature check to fail."],
    assertOtherTenantFails=["Issue a coupon for tenant A; verify it as tenant B.",
                            "Expect not genuine: the key of the tenant is part of the signature."],
    assertNoCreateRoute=["Collect all routes with RouteInventory.collect.",
                         "Expect no route that creates a coupon; call each coupon route with POST and a body that looks like a coupon and expect 404 or 405."])
# ------------------------------------------------------------------ slice 5: customer read
cls("CustomerRewardsController", "Thin door for the customer's own rewards (tier, coupons, credit status).",
    get=["Route needs the customer session (RouteGuard); the customer id comes from the session; any id in the query or body is ignored.",
         "Call CouponQueryService.ownRewards and return the tier, its value and validity at the time of earning and the credit status through CustomerCouponTransformer."],
    listCoupons=["Validate the query with CouponListQueryDto (state filter, sort, page).",
                 "Call CouponQueryService.ownCoupons with the customer from the session; RequestLimitsPolicy.assertWithin limits the page size.",
                 "Return name, value, state, expiry and code of each coupon through CustomerCouponTransformer; a coupon of another customer is never in the list."])
cls("CouponListQueryDto", "Checks the filter, sort and page values of the customer's coupon list.",
    rules=["state: valid, redeemed or expired; sort: expiresAt or issuedAt; both checked by SortFilterWhitelist, any other name is refused 422.",
           "page and pageSize: whole numbers; pageSize at most 50 (suggested); no customer id field."])
cls("CustomerCouponTransformer", "Builds the customer's reward answer.",
    toBody=["Return tier, value, validityDays (copied at earning), creditStatus (on its way, done, failed) and the coupons: name, value, state, expiresAt and code.",
            "The state is the effective state (Expired when the date has passed); the loyalty identifier, phone number and dealer staff names are never returned."])
cls("CouponStatePolicy", effectiveState=[
    "Take the stored state and the expiry date of the coupon and the current time from the shared clock.",
    "Return Redeemed when stored Redeemed; Expired when stored Valid and the expiry is before now; otherwise Valid.",
    "Never write the result back from here: it is worked out on every read."])
cls("CouponTransitions", "The table of the allowed coupon state changes.",
    todo=["Declare the table: Valid to Redeemed, Valid to Expired; Redeemed and Expired are final (no entry leaves them).",
          "Pass it to StatusTransitionPolicy.assertAllowed; do not repeat the rule in a service."])
cls("CustomerCouponIsolationSpec", "Test that a customer sees only own coupons and never an expired coupon as valid.",
    assertOtherCustomerNotFound=["Seed coupons for customer A and customer B; sign in as A and read the coupon list.",
                                 "Expect only A's coupons; send B's coupon id or customer id in the query and expect it ignored or 404, with no data of B."],
    assertExpiredNeverValid=["Seed a Valid coupon whose expiry is one second before the clock; read the list.",
                             "Expect state Expired; move the clock back and expect Valid again (the state is worked out, not stored)."])
# ------------------------------------------------------------------ slice 6: check
cls("CouponCheckController", "Thin door for the check of a coupon code by dealer staff.",
    check=["Route needs rewards.coupons.check (RequirePermission); TenantOpenGuard refuses a suspended or offboarded tenant with the standard refusal.",
           "Validate the body with CheckCouponDto; tenant, dealer and staff member come from the session, never from the body.",
           "Call CouponCheckService.check inside FailClosedRunner; return valid with the value to give, or exactly one reason, through CouponCheckTransformer."])
cls("CheckCouponDto", "Checks the shape of a coupon code before any lookup.",
    rules=["code: text of 16 to 64 characters, capital letters, digits and hyphens only (suggested pattern; the code format is not settled, D-19).",
           "An empty code or one with other characters is refused 422 before any lookup; no other field is accepted."])
cls("CouponCheckTransformer", "Builds the answer of a check so that only what staff need leaves.",
    toBody=["Return result (valid or one reason: not genuine, expired, already used with the date, not valid at this dealer), the value to give and the customer's first name for comparison at the counter.",
            "Never return the full code, the phone number, the loyalty identifier or another dealer's name."])
cls("FailedCheckLimiter", recordFailure=[
    "Build the counter key from the session id and the caller's address.",
    "Call RateLimiter.hit with CouponLimits.failedChecks (count and window).",
    "When the limit is passed write a security-log entry through SecurityEventEmitter.emit."])
cls("CouponLimits", "The numbers of the failed-check limit.",
    failedChecks=["Return 20 failed checks in a window of 10 minutes (from the LLD, suggested values; not settled, D-19)."])
cls("SensitiveFieldList", "Adds the field names of this epic to the shared list that the log masker uses.",
    todo=["Add couponCode, loyaltyIdentifier and phone to the sensitive field names of libs/common (a permitted extension of the platform register).",
          "LogMasker.mask then hides these values everywhere in logs and audit entries."])
cls("CouponCheckSpec", "Test of the check route: safe on error, limited, refused for a suspended tenant, no full code in the log.",
    assertSafeOnError=["Make the signature check throw (stand-in key service fails); call check.",
                       "Expect a refusal ('not valid'), never a valid answer."],
    assertLimit=["Send 21 wrong codes from one session within 10 minutes.",
                 "Expect the 21st answered 429 with the message and one security-log entry."],
    assertSuspendedTenantRefused=["Suspend the tenant; call check with a genuine code.",
                                  "Expect the standard refusal and no change to the coupon."],
    assertNoFullCodeInLog=["Run a check with a known code; read the log and audit output.",
                           "Expect no occurrence of the full code, only the masked form."])
# ------------------------------------------------------------------ slice 7: redeem
cls("RedeemCouponDto", "Checks the fields of a redeem call.",
    rules=["code: same pattern as CheckCouponDto.", "Idempotency-Key header: 16 to 64 characters, required (missing is 400).", "No dealer, staff or tenant field: they come from the session."])
cls("CouponRedeemTransformer", "Builds the answer of a redeem call.",
    toBody=["Return result redeemed, the value to give, the redemption time and the dealer name; on a repeat with the same key return the first result unchanged.",
            "Never return the customer's phone number or the loyalty identifier."])
cls("CouponRedeemRaceSpec", "Test that a coupon is redeemed exactly once and that rights are read on every request.",
    assertTwoAtOnceOneWins=["Start two redeem calls for the same code at the same moment from two dealers.",
                            "Expect exactly one success, one AlreadyUsedException (409 with the date) and one row in redemption."],
    assertRoleChangeAppliesNextRequest=["Redeem as a staff member; remove the permission; redeem again in the same session.",
                                        "Expect the second call refused: the rights are read on every request."],
    assertDeactivatedStaffRefused=["Deactivate the staff member; call redeem with a genuine code.",
                                   "Expect a refusal and the coupon still Valid."])
# ------------------------------------------------------------------ slice 8: credit
cls("CreditKeyBuilder", "Builds the unique key of a points credit.",
    build=["Join tenant id, customer id and tier into the key, in this order, with a fixed separator.",
           "Hash the joined text with HmacSigner.sign so that the key carries no personal value and is the same for every repeat of the same grant.",
           "Return the key; it is stored before any call to the loyalty programme and never regenerated."])
cls("CreditStatusController", "Thin door for the Tenant Administrator's list of points credits.",
    list=["Route needs rewards.credits.read (RequirePermission); RouteGuard refuses any other role.",
          "Validate the query with CreditStatusQueryDto; call LoyaltyCreditService.statusList for the tenant of the session.",
          "Return the list through CreditStatusTransformer."])
cls("CreditStatusQueryDto", "Checks the status filter and page of the credit list.",
    rules=["status: pending, done or failed (SortFilterWhitelist); any other word is refused 422.", "page and pageSize: whole numbers, pageSize at most 50 (suggested)."])
cls("CreditStatusTransformer", "Builds the credit status answer without personal data.",
    toBody=["Return tier, points, status, tries, lastTryAt and nextTryAt for each credit; a customer reference (first name and last two digits of the id) only.",
            "Never return the phone number, the full loyalty identifier or the credit key."])
cls("CreditQueueSpec", "Test of the credit request: stored before the call, no second credit, no personal data in the status.",
    assertStoredBeforeCall=["Make the loyalty stand-in fail (failNext) and call queueCredit.", "Expect one points_credit row with status pending and its key, although the call failed."],
    assertRepeatNoSecondCredit=["Call queueCredit twice for the same customer and tier.", "Expect one row; the second call returns the first (DuplicateCreditException is handled inside the service)."],
    assertStatusHasNoPersonalData=["Read the status list for a tenant with credits.", "Expect no phone number, loyalty identifier or credit key in the answer."])
# ------------------------------------------------------------------ slice 9: retry
cls("PointsCreditRetryService", applyResult=[
    "Take the outcome of the connector call: applied, still pending, or timeout.",
    "Applied: PointsCreditRepository.markDone with one conditional update (state still pending) and write the audit entry 'points credit done'.",
    "Timeout or not yet applied: add one try and set next_try_at from RetryPolicy.nextDelay(tries); the credit stays pending.",
    "Tries equal LoyaltySettings.maxTries: markFailed, write the audit entry and raise the notice to the Tenant Administrator (RetryLimitReachedException is the signal inside the service)."])
cls("LoyaltySettings", "The numbers of the retry of a points credit.",
    maxTries=["Return 5 tries (from the story; not settled, D-19)."],
    callTimeout=["Return 10 seconds as the time limit of one call to the loyalty programme (suggested)."])
cls("PointsCreditRepeatSpec", "Test of the retry: sent twice credited once, timeout keeps pending, limit marks failed.",
    assertSentTwiceCreditedOnce=["Send the same credit key twice through the stand-in loyalty programme (the answer of the first is lost).", "Expect points applied once and the credit marked done."],
    assertTimeoutKeepsPending=["Make the call time out (answerLate).", "Expect status pending, tries 1 and a later next_try_at."],
    assertLimitMarksFailed=["Fail five calls in a row.", "Expect status failed, one notice to the Tenant Administrator and no further send."])
# ------------------------------------------------------------------ slice 10: connector
cls("HttpLoyaltyAdapter", "The first adapter: reaches the tenant's loyalty programme as a web service.",
    credit=["Read the address and key name of the tenant from ConnectorSettingsReaderPort.read; the address is only the saved one, never a request value (AddressAllowList.assertAllowed).",
            "Read the key with KeyServicePort.getKey; build the body: loyalty identifier, points and credit key; sign it with HmacSigner.sign.",
            "Call OutsideCallClient.call with CircuitBreaker and LoyaltySettings.callTimeout; map the answer to applied, pending or failed.",
            "Never write the key, the identifier or the signature to a log (MaskedLogger)."],
    statusOf=["Read the saved address and key as in credit; ask the programme for the state of the credit key through OutsideCallClient.call.",
              "Map the answer to applied, pending or unknown; an error or a timeout is pending, never applied."])
cls("CreditCallbackDto", "Checks the fields of the signed callback of the loyalty programme.",
    rules=["key: the credit key (text, fixed length); status: applied or failed; timestamp: a time not older than 5 minutes (suggested window).",
           "The signature is read from the header by SignatureGuard, not from the body; unknown fields are refused."])
cls("CreditCallbackService", "Accepts a verified callback and marks the credit.",
    accept=["Find the credit by key for the tenant resolved from the key id (TenantResolverPort.resolveFromKeyId); not found: stop with no change.",
            "ReplayGuard.checkAndRemember(key, timestamp): a repeat is refused with no change.",
            "Status applied: markDone (conditional update, state still pending); failed: record the try and leave the retry job to decide.",
            "Write the audit entry; the answer carries no personal data."])
cls("PublicRoutes", "Adds the callback line to the list of public routes.",
    todo=["Add POST /api/public/v1/rewards/credits/callback to the public route manifest with the note 'signed, no session'.",
          "RouteInventory.assertGuardedOrPublic then accepts the route only because SignatureGuard is on it."])
cls("OutsideAddresses", "Holds the name of the loyalty target for each tenant.",
    todo=["Add the name 'loyalty' to the outside address names; the address itself is the tenant's connector setting, written only by the Tenant Administrator or the platform provider.",
          "A value typed in a request is never an address (AddressAllowList)."])
cls("LoyaltyCallbackSpec", "Test of the callback: unsigned, old, repeated and user-typed address are refused.",
    assertUnsignedRefused=["Send the callback with no signature and with a wrong one.", "Expect 401 and no change to the credit."],
    assertOldRefused=["Send a validly signed callback with a timestamp 10 minutes old.", "Expect 401 and no change."],
    assertReplayRefused=["Send the same signed callback twice.", "Expect the first accepted and the second refused, the credit marked once."],
    assertUserAddressNeverFetched=["Put an address into the callback body and the query.", "Expect the outside-call stand-in to record no call to it."])
# ------------------------------------------------------------------ slice 11: audit
cls("RewardAuditEvents", "The event names this epic writes to the audit log.",
    todo=["Declare: tier.created, tier.changed, tier.granted, coupon.defined, coupon.changed, coupon.issued, coupon.redeemed, coupon.refused, credit.sent, credit.retried, credit.done, credit.failed.",
          "AuditWriter accepts only a name from this list; an unknown name is a defect."])
cls("RewardAuditSpec", "Test that every event is written and that code and identifier are masked.",
    assertEveryEventWritten=["For each name in RewardAuditEvents run the action that raises it.", "Expect exactly one audit entry for each, with who, tenant, object, result and time."],
    assertCodeAndIdentifierMasked=["Redeem a coupon and send a credit; read the audit entries.", "Expect the code and the loyalty identifier masked (last four characters only)."])
# ------------------------------------------------------------------ slice 12: rbac
cls("RewardsRestrictedActions", "The list of routes of this epic with the roles allowed and refused, read by the test matrix.",
    list=["Return one row for each route of stories 1 to 11: route, allowed roles, refused roles.",
          "A new route is added here in the same change; RbacMatrix.forEachRestrictedAction reads this list."])
cls("RewardsRbacSpec", crossDealer=["Call each dealer-scoped route with the id of a definition or coupon of another dealer.", "Expect 404 or a refusal and no data of the other dealer."],
    crossCustomer=["Sign in as customer A and call each customer route with the id of a coupon of customer B.", "Expect not found and no data of B."],
    suspendedTenant=["Suspend the tenant and call each route of stories 1 to 11.", "Expect the standard refusal on every route."])
# ------------------------------------------------------------------ ports of other epics (stand-ins exist for the tests)
cls("StageProgressReaderPort", "A named door to the stage progress of a customer. The learning and assessment libraries give the real class later.",
    stagesCompleted=["Input: tenantId and customerId. Answer: the list of finished stages (awareness, education, assessment) with the finish time of each; an empty list when none.",
                     "Refusals: none for an unknown customer (empty list); a failure of the owner is an error the caller treats as 'not earned yet', never as earned."],
    assessmentPassed=["Input: tenantId and customerId. Answer: true when the customer's latest assessment attempt is passed, else false.",
                      "Never return the score or the answers; the grant needs only the yes or no."])
cls("ProgrammeSettingsReaderPort", "A named door to the programme settings of the tenant. The tenant settings library gives the real class later.",
    dealersMayDefineCoupons=["Input: tenantId. Answer: true or false for the setting 'dealers may define coupons'.",
                             "Until the setting exists in the programme settings (P-2) the answer is false."])
cls("ConnectorSettingsReaderPort", "A named door to the connector settings of the tenant, implemented on TenantConnectorSettingsReader.read of EPIC-INT-02.",
    read=["Input: tenantId and the connector kind loyalty. Answer: address, key name and adapter name of the tenant, or nothing when none is saved.",
          "The answer never holds the key itself, only its name in the secrets store."])
cls("LoyaltyPort", "The one door through which this epic reaches a loyalty programme; another programme is a new adapter.",
    credit=["Input: a request with loyalty identifier, points and credit key. Answer: applied, pending or failed, with a safe reason.",
            "The same credit key sent again must have no second effect at the programme; a timeout is pending, never failed."],
    statusOf=["Input: a credit key. Answer: applied, pending or unknown.", "Used by the retry when a callback was not received."])
cls("InMemoryLoyalty", "A stand-in for the loyalty programme, used by tests while access to the programme is awaited.",
    seed=["Store credits as applied or pending by credit key, so that a test can start from a known state."],
    failNext=["Make the next credit call fail once (an error, not a refusal) so that the retry and failed paths can run."],
    answerLate=["Make the next call apply the credit but answer after the time limit, so that the lost-answer case can run: the retry with the same key must change nothing."])
# ------------------------------------------------------------------ repositories: methods whose name hides what they do
cls("PointsCreditRepository",
    findDue=["Read the credits of table points_credit with status pending and next_try_at at or before now, oldest first, at most one batch (suggested size 100); the job holds the credit key, it never creates one.",
             "The tenant filter stays on: the job runs once per tenant through TenantContext.run."],
    statusFor=["Read the status, tries and next_try_at of the credit of one customer and tier; return nothing when there is none."])
cls("CouponRepository",
    findByCode=["Read the coupon by its code inside the tenant (unique key tenant and code); the tenant filter stays on, so a code of another tenant is simply not found.",
                "Return the coupon with its state, expiry, owner (tenant or dealer) and customer id; nothing else."],
    listForDealer=["List the coupons whose owner is the dealer of the session, with optional state and date filters, one page at a time; used by the dealer console through its own port."])
# NOTES-END

write(N, __file__, "pseudo_rwd01_notes.json")
