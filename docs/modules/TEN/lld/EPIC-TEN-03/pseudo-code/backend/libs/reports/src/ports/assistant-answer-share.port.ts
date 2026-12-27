/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/assistant-answer-share.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-BE-04
 * @story US-TEN03-001
 * @contract none
 * @slice 1  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-BE-04 | US-TEN03-001 | none | criteria none of its own (platform controls apply)
 * @class AssistantAnswerSharePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Suggested shape. Implemented by the assistant knowledge library: counts of approved, language-model and not-answered answers for a period.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AssistantAnswerSharePort {

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-BE-04
   * In plain words: contract of shares: input, answer and refusals as in the register of LLD section 3 (Suggested shape. Implemented by the assistant knowledge library: counts of approved, language-model ...
   * @dependencies none
   */
  // TODO: Contract of shares: input, answer and refusals as in the register of LLD section 3
  //       (Suggested shape. Implemented by the assistant knowledge library: counts of approved,
  //       language-model and not-answered answers for a period.).
  shares(): unknown;
}
