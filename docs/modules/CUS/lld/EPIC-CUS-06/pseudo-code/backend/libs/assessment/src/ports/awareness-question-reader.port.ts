/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/awareness-question-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-009-BE-02
 * @story US-CUS06-009
 * @contract none
 * @slice 9  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-009-BE-02 | US-CUS06-009 | none | criteria none of its own (platform controls apply)
 * @class AwarenessQuestionReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AwarenessQuestionReaderPort {

  /**
   * @story US-CUS06-009  @contract none  @subtask ST-CUS06-009-BE-02
   * In plain words: contract of five: input, answer and refusals as in the register of LLD section 3 (owner epic).
   * @dependencies none
   */
  // TODO: Contract of five: input, answer and refusals as in the register of LLD section 3 (owner
  //       epic).
  five(): unknown;
}
