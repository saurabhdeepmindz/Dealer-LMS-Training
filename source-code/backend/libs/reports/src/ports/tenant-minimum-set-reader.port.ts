/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-003-BE-04
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-PLT02-003-BE-04 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantMinimumSetReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the tenants library (facts about settings, dealers, content and the first administrator).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantMinimumSetReaderPort {

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-04
   * In plain words: contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the tenants library (facts about settings, dealers, content and the first administrator).).
   * @dependencies none
   */
  // TODO: Contract of read: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the tenants library (facts about settings, dealers, content and the first
  //       administrator).).
  read(): unknown;
}
