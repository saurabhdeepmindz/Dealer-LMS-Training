/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/audited-verdict-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-012-BE-03
 * @story US-PLT02-012
 * @contract TBD-PLT02-03 (TBD-Future)
 * @slice 12  @action new  @kind port
 */

/**
 * Class RTM: ST-PLT02-012-BE-03 | US-PLT02-012 | TBD-PLT02-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class AuditedVerdictReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the content library (audit method of CNT-03 and CNT-04).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AuditedVerdictReaderPort {

  /**
   * @story US-PLT02-012  @contract TBD-PLT02-03 (TBD-Future)  @subtask ST-PLT02-012-BE-03
   * In plain words: contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library (audit method of CNT-03 and CNT-04).).
   * @dependencies none
   */
  // TODO: Contract of read: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the content library (audit method of CNT-03 and CNT-04).).
  read(): unknown;
}
