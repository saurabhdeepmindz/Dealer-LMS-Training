/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/libs/tenants/src/ports/content-readiness.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-003-BE-05
 * @story US-TEN01-003
 * @contract none
 * @slice 3  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN01-003-BE-05 | US-TEN01-003 | none | criteria none of its own (platform controls apply)
 * @class ContentReadinessPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the content library: question counts per quiz type and the translation status per language.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ContentReadinessPort {

  /**
   * @story US-TEN01-003  @contract none  @subtask ST-TEN01-003-BE-05
   * In plain words: contract of countsPerType: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library: question counts per quiz type and the translation status ...
   * @dependencies none
   */
  // TODO: Contract of countsPerType: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the content library: question counts per quiz type and the translation status per
  //       language.).
  countsPerType(): unknown;

  /**
   * @story US-TEN01-003  @contract none  @subtask ST-TEN01-003-BE-05
   * In plain words: contract of translationStatus: input, answer and refusals as in the register of LLD section 3 (Implemented by the content library: question counts per quiz type and the translation ...
   * @dependencies none
   */
  // TODO: Contract of translationStatus: input, answer and refusals as in the register of LLD section
  //       3 (Implemented by the content library: question counts per quiz type and the translation status
  //       per language.).
  translationStatus(): unknown;
}
