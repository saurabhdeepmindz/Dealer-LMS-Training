/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/approved-answer-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-006-BE-04
 * @story US-TEN01-006
 * @contract none
 * @slice 6  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN01-006-BE-04 | US-TEN01-006 | none | criteria none of its own (platform controls apply)
 * @class ApprovedAnswerReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the assistant knowledge library: which of these answer ids are approved and have a video.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ApprovedAnswerReaderPort {

  /**
   * @story US-TEN01-006  @contract none  @subtask ST-TEN01-006-BE-04
   * In plain words: contract of withVideo: input, answer and refusals as in the register of LLD section 3 (Implemented by the assistant knowledge library: which of these answer ids are approved and have a ...
   * @dependencies none
   */
  // TODO: Contract of withVideo: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the assistant knowledge library: which of these answer ids are approved and have a
  //       video.).
  withVideo(): unknown;
}
