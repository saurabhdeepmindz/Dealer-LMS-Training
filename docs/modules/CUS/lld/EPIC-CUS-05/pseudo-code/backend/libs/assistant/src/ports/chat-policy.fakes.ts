/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/assistant/src/ports/chat-policy.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-002-BE-03
 * @story US-CUS05-002
 * @contract none
 * @slice 2  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS05-002-BE-03 | US-CUS05-002 | none | criteria none of its own (platform controls apply)
 * @class InMemoryChatPolicy
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryChatPolicy {

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  mayUse(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  reportUse(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS05-002  @contract none  @subtask ST-CUS05-002-BE-03
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
