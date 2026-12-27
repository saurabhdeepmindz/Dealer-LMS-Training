/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/seeds/tenant-sample-rewards.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-10
 * @story US-RWD01-001
 * @contract TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind seed
 */

/**
 * Class RTM: ST-RWD01-001-BE-10 | US-RWD01-001 | TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantSampleRewardsSeed
 * In plain words: Puts sample data in place until the tenant gives its own.
 * @dependencies RewardTierRepository.upsert (ST-RWD01-001-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantSampleRewardsSeed {

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-10
   * In plain words: load the tenant's own sample values (points, discount, free service) as tenant configuration marked as the tenant's proposal; never as platform defaults.
   * @dependencies RewardTierRepository.upsert (ST-RWD01-001-BE-06)
   */
  apply(): void {
    // TODO: Load the tenant's own sample values (points, discount, free service) as tenant
    //       configuration marked as the tenant's proposal; never as platform defaults.
  }
}
