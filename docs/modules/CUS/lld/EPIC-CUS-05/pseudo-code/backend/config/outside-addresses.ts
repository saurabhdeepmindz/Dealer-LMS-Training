/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/config/outside-addresses.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-005-BE-05
 * @story US-CUS05-005
 * @contract none
 * @slice 5  @action extend  @kind config
 */

/**
 * Class RTM: ST-CUS05-005-BE-05 | US-CUS05-005 | none | criteria none of its own (platform controls apply)
 * @class OutsideAddresses
 * In plain words: The written list of outside addresses that the platform may call (the allow list).
 * @dependencies AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OutsideAddresses {

  /**
   * @story US-CUS05-005  @contract none  @subtask ST-CUS05-005-BE-05
   * In plain words: lists the allowed outside addresses
   * @dependencies AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
   */
  list(): void {
    // TODO: 1 Hold the name and address of the chat component and of the tenant's speech service;
    //       callers use the name, never an address typed in code.
    // TODO: 2 AddressAllowList.assertAllowed refuses every other address. The speech provider entry is
    //       added when it is chosen (OI-002).
  }
}
