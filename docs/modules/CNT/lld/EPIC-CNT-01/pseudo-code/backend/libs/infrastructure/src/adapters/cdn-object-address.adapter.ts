/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/infrastructure/src/adapters/cdn-object-address.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-005-BE-13
 * @story US-CNT01-005
 * @contract none (internal)
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-005-BE-13 | US-CNT01-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class CdnObjectAddressAdapter
 * In plain words: The network storage side of ObjectAddressPort (point P-3).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CdnObjectAddressAdapter {

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-13
   * In plain words: makes a signed upload address
   * @dependencies none
   */
  issueUpload(): void {
    // TODO: Make a time-limited address for one object key in the quarantine place, bound to the size
    //       and the type; the key is made by the server, never by the client.
  }

  /**
   * @story US-CNT01-005  @contract none (internal)  @subtask ST-CNT01-005-BE-13
   * In plain words: makes a signed download address
   * @dependencies none
   */
  signDownload(): void {
    // TODO: Make a network address for the stored object that lives for a very short time; the object
    //       key never reaches the screen.
  }
}
