/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/apps/admin-api/src/transformer/dealer.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-002-BE-08
 * @story US-TEN02-002
 * @contract API-NET-02
 * @slice 2  @action new  @kind transformer  @phase 1
 */

/**
 * Class RTM: ST-TEN02-002-BE-08 | US-TEN02-002 | API-NET-02 | criteria none of its own (platform controls apply)
 * @class DealerTransformer
 * In plain words: Builds the answer of API-NET-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerTransformer {

  /**
   * @story US-TEN02-002  @contract API-NET-02  @subtask ST-TEN02-002-BE-08
   * In plain words: return only what the contract answers: 201 {data:{dealerId, name, city, code, group, type, customers, status}} (suggested shape); the dealer is Active and the QR code can be asked for at ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toDealer(): void {
    // TODO: Return only what the contract answers: 201 {data:{dealerId, name, city, code, group, type,
    //       customers, status}} (suggested shape); the dealer is Active and the QR code can be asked for at
    //       once (API-NET-06)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
