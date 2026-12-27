/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/config/outside-addresses.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-010-BE-07
 * @story US-STF01-010
 * @contract none
 * @slice 10  @action extend  @kind config
 */

/**
 * Class RTM: ST-STF01-010-BE-07 | US-STF01-010 | none | criteria none of its own (platform controls apply)
 * @class OutsideAddresses
 * In plain words: Fixed list of the outside targets; this slice adds the target name 'email'.
 * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OutsideAddresses {

  /**
   * @story US-STF01-010  @contract none  @subtask ST-STF01-010-BE-07
   * In plain words: lists the fixed outside targets
   * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01)
   */
  list(): void {
    // TODO: 1 Add the target name 'email' with its address read from configuration (the provider is
    //       chosen in the HLD, TBD-STF01-01); no address is ever taken from a request or a user (A10).
    // TODO: 2 OutsideCallClient.call accepts only names on this list.
  }
}
