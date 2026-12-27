/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/speech/src/adapters/speech-stub.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-04
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-04 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class SpeechStubAdapter
 * In plain words: A stand-in speech adapter for tests.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechStubAdapter {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-04
   * In plain words: return pass.
   * @dependencies none
   */
  check(): void {
    // TODO: Return pass.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-04
   * In plain words: return the text given to seed() for this audio, or an empty text.
   * @dependencies none
   */
  recognise(): void {
    // TODO: Return the text given to seed() for this audio, or an empty text.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-04
   * In plain words: return a fixed short audio marker.
   * @dependencies none
   */
  synthesise(): void {
    // TODO: Return a fixed short audio marker.
  }
}
