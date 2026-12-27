/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-004-BE-02
 * @story US-CUS07-004
 * @contract none
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS07-004-BE-02 | US-CUS07-004 | none | criteria none of its own (platform controls apply)
 * @class ShareTransformer
 * In plain words: Shapes the answer of the share call.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShareTransformer {

  /**
   * @story US-CUS07-004  @contract none  @subtask ST-CUS07-004-BE-02
   * In plain words: returns the share text, picture address and check link
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(): void {
    // TODO: 1 Call ResponseMapper.map with the shape: text, pictureAddress (when ready), checkLink.
    // TODO: 2 No mobile number, dealer, full name or session value in any field (AC-SEC-CUS-17-04).
  }
}
