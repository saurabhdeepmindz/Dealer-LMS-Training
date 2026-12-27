/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/customer-session.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-03
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS01-005-BE-03 | US-CUS01-005 | API-AUTH-03 | criteria none of its own (platform controls apply)
 * @class CustomerSessionTransformer
 * In plain words: Builds the answer of API-AUTH-03 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSessionTransformer {

  /**
   * @story US-CUS01-005  @contract API-AUTH-03  @subtask ST-CUS01-005-BE-03
   * In plain words: return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, returning}}; access and refresh values are set as secure, http-only, same-site ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds,
    //       noticeSeconds, returning}}; access and refresh values are set as secure, http-only, same-site
    //       cookies; the answer is not cacheable
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
