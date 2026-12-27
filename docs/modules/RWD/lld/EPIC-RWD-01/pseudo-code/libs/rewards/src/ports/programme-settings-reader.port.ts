/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/ports/programme-settings-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-10
 * @story US-RWD01-003
 * @contract TBD-RWD01-04 (TBD-Future)
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-RWD01-003-BE-10 | US-RWD01-003 | TBD-RWD01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ProgrammeSettingsReaderPort
 * In plain words: A named door to the programme settings of the tenant. The tenant settings library gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ProgrammeSettingsReaderPort {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04 (TBD-Future)  @subtask ST-RWD01-003-BE-10
   * In plain words: input: tenantId. Answer: true or false for the setting 'dealers may define coupons'.
   * @dependencies none
   */
  // TODO: 1 Input: tenantId. Answer: true or false for the setting 'dealers may define coupons'.
  // TODO: 2 Until the setting exists in the programme settings (P-2) the answer is false.
  dealersMayDefineCoupons(): unknown;
}
