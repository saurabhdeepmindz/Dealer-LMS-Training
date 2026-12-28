/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/stage-completion-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-08
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-005-BE-08 | US-CUS06-005 | none | criteria none of its own (platform controls apply)
 * @class StageCompletionReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the programme epic (API-PRG-06); the certificate epic reads it too.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StageCompletionReaderPort {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-08
   * In plain words: contract of openStages: input, answer and refusals as in the register of LLD section 3 (Implemented by the programme epic (API-PRG-06); the certificate epic reads it too.).
   * @dependencies none
   */
  // TODO: Contract of openStages: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the programme epic (API-PRG-06); the certificate epic reads it too.).
  openStages(): unknown;
}
