/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/template-approval.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-007-BE-05
 * @story US-TEN03-007
 * @contract none
 * @slice 7  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN03-007-BE-05 | US-TEN03-007 | none | criteria none of its own (platform controls apply)
 * @class TemplateApprovalPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: TBD-Future (TBD-TEN03-06). The tenant's list of approved templates; no operation exists.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TemplateApprovalPort {

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-05
   * In plain words: contract of isApproved: input, answer and refusals as in the register of LLD section 3 (TBD-Future (TBD-TEN03-06). The tenant's list of approved templates; no operation exists.).
   * @dependencies none
   */
  // TODO: Contract of isApproved: input, answer and refusals as in the register of LLD section 3
  //       (TBD-Future (TBD-TEN03-06). The tenant's list of approved templates; no operation exists.).
  isApproved(): unknown;
}
