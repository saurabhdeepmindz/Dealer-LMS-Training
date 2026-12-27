/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/ports/speech.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-004-BE-02
 * @story US-CUS05-004
 * @contract none
 * @slice 4  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS05-004-BE-02 | US-CUS05-004 | none | criteria none of its own (platform controls apply)
 * @class InMemorySpeech
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemorySpeech {

  /**
   * @story US-CUS05-004  @contract none  @subtask ST-CUS05-004-BE-02
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  toText(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS05-004  @contract none  @subtask ST-CUS05-004-BE-02
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  toSpeech(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
