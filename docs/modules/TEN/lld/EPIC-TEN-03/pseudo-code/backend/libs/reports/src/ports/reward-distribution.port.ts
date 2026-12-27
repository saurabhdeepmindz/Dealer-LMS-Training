/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/reward-distribution.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-006-BE-02
 * @story US-TEN03-006
 * @contract none
 * @slice 6  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN03-006-BE-02 | US-TEN03-006 | none | criteria none of its own (platform controls apply)
 * @class RewardDistributionPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: TBD-Future. Implemented over the coupon read side of LLD-EPIC-RWD-01 (a grouped count is requested there, point P-9).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface RewardDistributionPort {

  /**
   * @story US-TEN03-006  @contract none  @subtask ST-TEN03-006-BE-02
   * In plain words: contract of countByTier: input, answer and refusals as in the register of LLD section 3 (TBD-Future. Implemented over the coupon read side of LLD-EPIC-RWD-01 (a grouped count is ...
   * @dependencies none
   */
  // TODO: Contract of countByTier: input, answer and refusals as in the register of LLD section 3
  //       (TBD-Future. Implemented over the coupon read side of LLD-EPIC-RWD-01 (a grouped count is
  //       requested there, point P-9).).
  countByTier(): unknown;
}
