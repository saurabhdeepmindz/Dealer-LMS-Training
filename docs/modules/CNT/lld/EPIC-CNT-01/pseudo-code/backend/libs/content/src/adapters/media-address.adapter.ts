/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/adapters/media-address.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-06
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-005-BE-06 | US-CNT01-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class MediaAddressAdapter
 * In plain words: Gives the customer learning library a short address for a lesson picture (MediaAddressPort of LLD-EPIC-CUS-03).
 * @dependencies FileAddressService.forChat (ST-CNT01-005-BE-02); ContentNotFoundException (ST-CNT01-001-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MediaAddressAdapter {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-06
   * In plain words: makes a signed address for one picture
   * @dependencies FileAddressService.forChat (ST-CNT01-005-BE-02); ContentNotFoundException (ST-CNT01-001-BE-07)
   */
  signedAddress(): void {
    // TODO: 1 Call FileAddressService.forChat for the customer of the session (an address bound to one
    //       customer and one file) and return it with its expiry.
    // TODO: 2 A file that is not an accepted lesson picture of the tenant gives
    //       ContentNotFoundException; no address is made.
  }
}
