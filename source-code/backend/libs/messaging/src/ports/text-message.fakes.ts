/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-011-BE-03
 * @story US-CUS01-011
 * @contract none (test)
 * @slice 11  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS01-011-BE-03 | US-CUS01-011 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryTextMessage
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for tests of every epic that sends a message.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTextMessage {

  /**
   * @story US-CUS01-011  @contract none (test)  @subtask ST-CUS01-011-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  isConfigured(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS01-011  @contract none (test)  @subtask ST-CUS01-011-BE-03
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  send(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS01-011  @contract none (test)  @subtask ST-CUS01-011-BE-03
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }

  /**
   * @story US-CUS01-011  @contract none (test)  @subtask ST-CUS01-011-BE-03
   * In plain words: make the next call fail once, so that the retry and dead-letter tests can run.
   * @dependencies none
   */
  failNext(): void {
    // TODO: Make the next call fail once, so that the retry and dead-letter tests can run.
  }
}
