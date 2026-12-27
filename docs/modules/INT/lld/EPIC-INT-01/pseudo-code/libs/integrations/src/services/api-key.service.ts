/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-07
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action TransactionHelper, IdempotencyRecordRepository, AuditWriter  @kind service
 */

/**
 * Class RTM: ST-INT01-005-BE-07 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyService
 * @owasp A04 AC-SEC-INT01-X-10
 * @owasp A09 AC-SEC-INT01-X-21
 * Control (A04): A key creation or revoke sent twice has no second effect [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * Control (A09): Key create, revoke, change and webhook register or remove write an entry that cannot be changed afterwards [Reuse AuditWriter.record (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: tenant Administrator creates and lists API keys (Later phase). In short: AllowedActionList.assertAllValid.
 * @dependencies AllowedActionList.assertAllValid (ST-INT01-005-BE-05); KeySecretMaker.makeKey (ST-INT01-007-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ApiKeyRepository.insert (ST-INT01-005-BE-03); SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); ApiKeyRepository.listForTenant (ST-INT01-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyService {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-07
   * In plain words: AllowedActionList.assertAllValid.
   * @dependencies AllowedActionList.assertAllValid (ST-INT01-005-BE-05); KeySecretMaker.makeKey (ST-INT01-007-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); ApiKeyRepository.insert (ST-INT01-005-BE-03)
   */
  create(): void {
    // TODO: 1 AllowedActionList.assertAllValid.
    // TODO: 2 KeySecretMaker.makeKey (slice 7) gives the key; keep only hashKey and endPart.
    // TODO: 3 TransactionHelper.run: insert the api_key row and IntegrationAuditRecorder.record (who,
    //       what, tenant, when) in the same transaction (the recorder is cited from LLD-EPIC-INT-02).
    // TODO: 4 Return the key once.
  }

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-07
   * In plain words: sort and filter names are checked against ApiKeyListFields (SortFilterWhitelist.assertSort); page size at most 100.
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02); ApiKeyRepository.listForTenant (ST-INT01-005-BE-03)
   */
  list(): void {
    // TODO: 1 Sort and filter names are checked against ApiKeyListFields
    //       (SortFilterWhitelist.assertSort); page size at most 100.
    // TODO: 2 Read the tenant's keys with the tenant filter.
    // TODO: 3 Return name, allowed actions, created, last used and the end part only.
  }
}
