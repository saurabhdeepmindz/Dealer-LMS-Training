/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key-auth.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-02
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action TokenFactory, NeutralAnswerPolicy, TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT01-008-BE-02 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyAuthService
 * @owasp A07 AC-SEC-INT01-X-16
 * Control (A07): An expired, revoked or unknown key gets one answer that does not say which [Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase). In short: TokenFactory.hashForStore over the presented key; look up by hash (ApiKeyRepository.findByHash).
 * @dependencies TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); ApiKeyRepository.findByHash (ST-INT01-005-BE-03); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); FailedKeyWatch.recordFailure (ST-INT01-008-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyAuthService {

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-02
   * In plain words: TokenFactory.hashForStore over the presented key; look up by hash (ApiKeyRepository.findByHash).
   * @dependencies TokenFactory.hashForStore (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); ApiKeyRepository.findByHash (ST-INT01-005-BE-03); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); FailedKeyWatch.recordFailure (ST-INT01-008-BE-05)
   */
  authenticate(): void {
    // TODO: 1 TokenFactory.hashForStore over the presented key; look up by hash
    //       (ApiKeyRepository.findByHash).
    // TODO: 2 Refuse an unknown, expired or revoked key with one neutral answer that does not say
    //       which (NeutralAnswerPolicy.respond).
    // TODO: 3 Check the tenant of the data against the key's tenant and the allowed action.
    // TODO: 4 FailedKeyWatch.recordFailure on a miss.
  }

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-02
   * In plain words: take the operation id of the call and the allowedActions of the key.
   * @dependencies none
   */
  checkAction(): void {
    // TODO: 1 Take the operation id of the call and the allowedActions of the key.
    // TODO: 2 When the operation is not in the list throw ActionNotAllowedException (403) and write a
    //       security-log entry naming the key id, not the key.
    // TODO: 3 Check that the tenant of the data asked for is the tenant of the key; a mismatch returns
    //       nothing, as for a missing record.
  }
}
