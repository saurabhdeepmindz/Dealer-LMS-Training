/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/common/src/constants/sensitive-field-list.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-006-BE-09
 * @story US-RWD01-006
 * @contract none
 * @slice 6  @action extend  @kind service
 */

/**
 * Class RTM: ST-RWD01-006-BE-09 | US-RWD01-006 | none | criteria none of its own (platform controls apply)
 * @class SensitiveFieldList
 * In plain words: Adds the field names of this epic to the shared list that the log masker uses.
 * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SensitiveFieldList {
  // TODO: Named in the LLD: adds couponCode, loyaltyIdentifier, phone
  // TODO: Add couponCode, loyaltyIdentifier and phone to the sensitive field names of libs/common (a
  //       permitted extension of the platform register).
  // TODO: LogMasker.mask then hides these values everywhere in logs and audit entries.
}
