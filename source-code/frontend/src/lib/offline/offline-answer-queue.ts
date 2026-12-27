/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/offline/offline-answer-queue.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-011-FE-01
 * @story US-CUS02-011
 * @contract API-PRG-04
 * @slice 11  @action new  @kind lib
 * @hf   (states: )
 */

/**
 * Class RTM: ST-CUS02-011-FE-01 | US-CUS02-011 | API-PRG-04 | criteria AC-SEC-CUS-23-03
 * @class OfflineAnswerQueue
 * @owasp A02 AC-SEC-CUS-23-03
 * Control (A02): After sign-out no personal detail stays in the device store other than what the exit rule allows [New (front end; rule of open point P-8)]
 * In plain words: A small shared helper of the front end. Others use it: Call add(step) for every step or answer; it saves at once when online and keeps it when offline; flush sends each once with its key.
 * @dependencies ProgressApi.save (ST-CUS02-011-FE-04); EncryptedQueueStore.put (ST-CUS02-011-FE-02); ConnectionStatus.onChange (ST-CUS02-011-FE-03); IdempotencyKey.create (other epic or framework); EncryptedQueueStore.takeAll (ST-CUS02-011-FE-02); EncryptedQueueStore.wipe (ST-CUS02-011-FE-02); DeviceDataCleaner.clear (ST-CUS02-009-FE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class OfflineAnswerQueue {

  /**
   * @story US-CUS02-011  @contract API-PRG-04  @subtask ST-CUS02-011-FE-01
   * In plain words: ProgressApi.save with a new Idempotency-Key.
   * @dependencies ProgressApi.save (ST-CUS02-011-FE-04); EncryptedQueueStore.put (ST-CUS02-011-FE-02); ConnectionStatus.onChange (ST-CUS02-011-FE-03); IdempotencyKey.create (other epic or framework)
   */
  add(): void {
    // TODO: 1 ProgressApi.save with a new Idempotency-Key.
    // TODO: 2 On a network error or while offline, EncryptedQueueStore.put (encrypted, the key held in
    //       memory, no name or number in the entry, kept for the Customer ID only).
    // TODO: 3 StateMessage offline card says answers are kept.
    // TODO: 4 When ConnectionStatus.onChange reports online, flush sends each entry in order with its
    //       own key; the server saves each once; progress is the same on every device.
    // TODO: 5 A step refused by the platform is dropped with the standard message and does not block
    //       the rest.
  }

  /**
   * @story US-CUS02-011  @contract API-PRG-04  @subtask ST-CUS02-011-FE-01
   * In plain words: sends the queued items once each
   * @dependencies EncryptedQueueStore.takeAll (ST-CUS02-011-FE-02)
   */
  flush(): void {
    // TODO: 1 EncryptedQueueStore.takeAll, then send each item in order with its own key.
    // TODO: 2 An item that fails is put back; stop at the first network failure; never send one twice.
  }

  /**
   * @story US-CUS02-011  @contract API-PRG-04  @subtask ST-CUS02-011-FE-01
   * In plain words: on session end flush once; whatever could not be sent stays encrypted without name or number, for the same Customer ID only, and is removed once sent (suggested answer to open point ...
   * @dependencies EncryptedQueueStore.wipe (ST-CUS02-011-FE-02); DeviceDataCleaner.clear (ST-CUS02-009-FE-03)
   */
  clearOnExit(): void {
    // TODO: On session end flush once; whatever could not be sent stays encrypted without name or
    //       number, for the same Customer ID only, and is removed once sent (suggested answer to open point
    //       P-8). Nothing else of the customer stays on the device (DeviceDataCleaner keeps only this).
  }
}
