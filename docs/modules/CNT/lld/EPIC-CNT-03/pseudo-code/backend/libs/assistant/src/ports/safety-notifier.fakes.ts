/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/ports/safety-notifier.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-005-BE-02
 * @story US-CNT03-005
 * @contract none (internal)
 * @slice 5  @action new  @kind fake
 */

/**
 * Class RTM: ST-CNT03-005-BE-02 | US-CNT03-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class NoOpSafetyNotifier
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NoOpSafetyNotifier {

  /**
   * @story US-CNT03-005  @contract none (internal)  @subtask ST-CNT03-005-BE-02
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  flagged(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
