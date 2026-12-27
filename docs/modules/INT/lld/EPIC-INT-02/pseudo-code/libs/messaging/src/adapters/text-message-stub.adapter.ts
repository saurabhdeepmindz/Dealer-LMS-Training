/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/messaging/src/adapters/text-message-stub.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-02
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-02 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class TextMessageStubAdapter
 * In plain words: A stand-in text message adapter for tests and demos.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TextMessageStubAdapter {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-02
   * In plain words: record the number and text in memory and return sent; a test reads what was recorded.
   * @dependencies none
   */
  send(): void {
    // TODO: Record the number and text in memory and return sent; a test reads what was recorded.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-02
   * In plain words: return true.
   * @dependencies none
   */
  isConfigured(): void {
    // TODO: Return true.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-02
   * In plain words: return pass.
   * @dependencies none
   */
  check(): void {
    // TODO: Return pass.
  }
}
