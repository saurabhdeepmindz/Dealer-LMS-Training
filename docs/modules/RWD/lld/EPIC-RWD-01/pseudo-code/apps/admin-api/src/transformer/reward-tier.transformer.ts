/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/reward-tier.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-03
 * @story US-RWD01-001
 * @contract TBD-RWD01-01, TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-001-BE-03 | US-RWD01-001 | TBD-RWD01-01, TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RewardTierTransformer
 * In plain words: Builds the tier answer with the fields of the tenant's own tiers only.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardTierTransformer {

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-01, TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-03
   * In plain words: return for each tier: tier, rewardType, value, validityDays, fundingNote, description, status (set or not set) and updatedAt.
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toBody(): void {
    // TODO: 1 Return for each tier: tier, rewardType, value, validityDays, fundingNote, description,
    //       status (set or not set) and updatedAt.
    // TODO: 2 A tier with no row is returned as status not set with no value; never invent an offer or
    //       a sample value (the tenant's own sample values are shown as 'tenant proposal').
    // TODO: 3 Leave out tenant_id and every internal column; pass the list through ResponseMapper.map.
  }
}
