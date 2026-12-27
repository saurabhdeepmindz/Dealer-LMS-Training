/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/api-key-list-fields.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-06
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action SortFilterWhitelist  @kind service
 */

/**
 * Class RTM: ST-INT01-005-BE-06 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyListFields
 * @owasp A03 AC-SEC-INT01-X-09
 * Control (A03): A sort or filter name not on the list is refused [Reuse SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01)]
 * In plain words: The sort and filter names of the key list.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyListFields {
  // TODO: Sort names: name, createdAt, lastUsedAt; filter names: status (active, revoked) (suggested
  //       list).
  // TODO: Used by SortFilterWhitelist.assertSort and assertFilter.
}
