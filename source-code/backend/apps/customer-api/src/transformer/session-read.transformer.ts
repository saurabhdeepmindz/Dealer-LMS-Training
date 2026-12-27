/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/session-read.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-001-BE-02
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-CUS02-001-BE-02 | US-CUS02-001 | API-AUTH-06 | criteria AC-SEC-CUS-20-04
 * @class SessionReadTransformer
 * @owasp A02 AC-SEC-CUS-20-04
 * Control (A02): The session answer carries the name but no mobile number and is not to be stored by browsers or proxies [Reuse ResponseMapper.map and NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-AUTH-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionReadTransformer {

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-02
   * In plain words: return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind}} (suggested shape; the mobile number is never in it); ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(): void {
    // TODO: Return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds,
    //       noticeSeconds, expiresAt, deviceKind}} (suggested shape; the mobile number is never in it);
    //       answer is marked not cacheable
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
