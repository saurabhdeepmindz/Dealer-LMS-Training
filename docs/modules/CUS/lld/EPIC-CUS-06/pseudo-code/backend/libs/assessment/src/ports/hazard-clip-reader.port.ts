/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/hazard-clip-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-008-BE-03
 * @story US-CUS06-008
 * @contract none
 * @slice 8  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-008-BE-03 | US-CUS06-008 | none | criteria none of its own (platform controls apply)
 * @class HazardClipReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface HazardClipReaderPort {

  /**
   * @story US-CUS06-008  @contract none  @subtask ST-CUS06-008-BE-03
   * In plain words: contract of hazardStartMs: input, answer and refusals as in the register of LLD section 3 (owner epic).
   * @dependencies none
   */
  // TODO: Contract of hazardStartMs: input, answer and refusals as in the register of LLD section 3
  //       (owner epic).
  hazardStartMs(): unknown;
}
