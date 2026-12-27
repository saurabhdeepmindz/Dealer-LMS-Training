/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/apps/admin-api/src/transformer/api-key.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-11
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action ResponseMapper  @kind transformer
 */

/**
 * Class RTM: ST-INT01-005-BE-11 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyTransformer
 * In plain words: Builds the key answers.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyTransformer {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-11
   * In plain words: return id, name, allowedActions, ratePerMinute, status, createdAt, lastUsedAt and keyEnd (the short end part).
   * @dependencies none
   */
  toListItem(): void {
    // TODO: 1 Return id, name, allowedActions, ratePerMinute, status, createdAt, lastUsedAt and keyEnd
    //       (the short end part).
    // TODO: 2 Never return the hash, the full key or tenant_id.
  }

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-11
   * In plain words: return the same fields as the list item plus the full key, once, in the field key.
   * @dependencies none
   */
  toCreated(): void {
    // TODO: 1 Return the same fields as the list item plus the full key, once, in the field key.
    // TODO: 2 The controller adds the headers Cache-Control: no-store and Pragma: no-cache; no later
    //       answer can contain the key.
  }
}
