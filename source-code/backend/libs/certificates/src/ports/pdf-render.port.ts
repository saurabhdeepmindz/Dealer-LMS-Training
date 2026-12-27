/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/ports/pdf-render.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-011-BE-04
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS07-011-BE-04 | US-CUS07-011 | none | criteria none of its own (platform controls apply)
 * @class PdfRenderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface PdfRenderPort {

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-04
   * In plain words: contract of render: input, answer and refusals as in the register of LLD section 3 (owner epic).
   * @dependencies none
   */
  // TODO: Contract of render: input, answer and refusals as in the register of LLD section 3 (owner
  //       epic).
  render(): unknown;
}
