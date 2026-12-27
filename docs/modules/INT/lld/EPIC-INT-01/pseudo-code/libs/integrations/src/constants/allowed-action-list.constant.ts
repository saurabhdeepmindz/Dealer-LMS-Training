/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/constants/allowed-action-list.constant.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-005-BE-05
 * @story US-INT01-005
 * @contract none
 * @slice 5  @action ValidationFailedException  @kind service
 */

/**
 * Class RTM: ST-INT01-005-BE-05 | US-INT01-005 | none | criteria none of its own (platform controls apply)
 * @class AllowedActionList
 * In plain words: The list of actions a key may be given.
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AllowedActionList {

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-05
   * In plain words: return the list of operation ids a tenant may open to a key. The list is not decided (open point P-1): start with the empty list plus the read operations that the tenant confirms ...
   * @dependencies none
   */
  names(): void {
    // TODO: Return the list of operation ids a tenant may open to a key. The list is not decided (open
    //       point P-1): start with the empty list plus the read operations that the tenant confirms
    //       (suggested).
  }

  /**
   * @story US-INT01-005  @contract none  @subtask ST-INT01-005-BE-05
   * In plain words: check that the list sent is not empty and every entry is on names(); each entry at most once.
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  assertAllValid(): void {
    // TODO: 1 Check that the list sent is not empty and every entry is on names(); each entry at most
    //       once.
    // TODO: 2 Throw ValidationFailedException naming allowedActions and the entry that is not on the
    //       list.
  }
}
