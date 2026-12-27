/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/code-request.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-03
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS01-004-BE-03 | US-CUS01-004 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class CodeRequestTransformer
 * In plain words: Builds the answer of API-AUTH-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeRequestTransformer {

  /**
   * @story US-CUS01-004  @contract API-AUTH-02  @subtask ST-CUS01-004-BE-03
   * In plain words: return only what the contract answers: 200 {data:{resendAfterSeconds, maskedMobile}}, for example 30 and +91 98XXXX4821
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{resendAfterSeconds, maskedMobile}}, for
    //       example 30 and +91 98XXXX4821
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
