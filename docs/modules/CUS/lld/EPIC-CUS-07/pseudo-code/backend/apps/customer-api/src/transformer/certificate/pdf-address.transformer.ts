/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-003-BE-03
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS07-003-BE-03 | US-CUS07-003 | none | criteria none of its own (platform controls apply)
 * @class PdfAddressTransformer
 * In plain words: Shapes the answer of the PDF address call.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PdfAddressTransformer {

  /**
   * @story US-CUS07-003  @contract none  @subtask ST-CUS07-003-BE-03
   * In plain words: returns the address or the preparing state
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(): void {
    // TODO: 1 Call ResponseMapper.map with the shape: state (ready or preparing), address, expiresAt
    //       (5 minutes after the call, P-10).
    // TODO: 2 Never add the storage path, the checksum or another customer's data.
  }
}
