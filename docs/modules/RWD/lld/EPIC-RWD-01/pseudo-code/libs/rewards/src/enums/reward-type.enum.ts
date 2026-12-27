/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/enums/reward-type.enum.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-07
 * @story US-RWD01-001
 * @contract TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-001-BE-07 | US-RWD01-001 | TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class RewardType
 * In plain words: The four reward types a tenant can choose: points, discount, free service, other.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RewardType {
  // TODO: Named in the LLD: points, discount, free service, other
  // TODO: Declare the four values: points, discount, free_service, other; they are stored and returned
  //       as these exact words.
  // TODO: Add a helper isAutomatic(type): true for points, discount and free service; false for other
  //       (other carries only a tenant-written description, P-9).
}
