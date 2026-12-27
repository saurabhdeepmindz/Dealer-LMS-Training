/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/encrypted-queue-store.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-011-FE-02
 * @story US-CUS02-011
 * @contract none
 * @slice 11  @action new  @kind lib
 * @hf   (states: )
 */

/**
 * Class RTM: ST-CUS02-011-FE-02 | US-CUS02-011 | none | criteria none of its own (platform controls apply)
 * @class EncryptedQueueStore
 * In plain words: A small shared helper of the front end.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class EncryptedQueueStore {

  /**
   * @story US-CUS02-011  @contract none  @subtask ST-CUS02-011-FE-02
   * In plain words: stores one queued item encrypted
   * @dependencies none
   */
  put(): void {
    // TODO: Encrypt the item with the session key (Web Crypto) and store it in IndexedDB with its
    //       Idempotency-Key.
  }

  /**
   * @story US-CUS02-011  @contract none  @subtask ST-CUS02-011-FE-02
   * In plain words: returns and removes all queued items
   * @dependencies none
   */
  takeAll(): void {
    // TODO: Read all rows in order, decrypt them, remove them in one transaction, return them.
  }

  /**
   * @story US-CUS02-011  @contract none  @subtask ST-CUS02-011-FE-02
   * In plain words: removes everything stored
   * @dependencies none
   */
  wipe(): void {
    // TODO: Delete the store; called on exit and when the session ends so that nothing stays on the
    //       device.
  }
}
