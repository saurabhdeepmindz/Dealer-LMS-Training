/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/speech/src/adapters/speech-provider.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-006-BE-03
 * @story US-INT02-006
 * @contract none
 * @slice 6  @action OutsideCallClient  @kind service
 */

/**
 * Class RTM: ST-INT02-006-BE-03 | US-INT02-006 | none | criteria none of its own (platform controls apply)
 * @class SpeechProviderAdapter
 * In plain words: The adapter of the speech and answer provider.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechProviderAdapter {

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-03
   * In plain words: do a light call to the provider (a status or empty request); return pass or fail with a safe reason.
   * @dependencies none
   */
  check(): void {
    // TODO: Do a light call to the provider (a status or empty request); return pass or fail with a
    //       safe reason.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-03
   * In plain words: send the audio of the customer's question with the language; return the recognised text or a failure with a safe reason.
   * @dependencies none
   */
  recognise(): void {
    // TODO: 1 Send the audio of the customer's question with the language; return the recognised text
    //       or a failure with a safe reason.
    // TODO: 2 Time limit 10 seconds; no audio or text is logged.
  }

  /**
   * @story US-INT02-006  @contract none  @subtask ST-INT02-006-BE-03
   * In plain words: send the answer text with the language; return the audio address or bytes or a failure with a safe reason.
   * @dependencies none
   */
  synthesise(): void {
    // TODO: Send the answer text with the language; return the audio address or bytes or a failure
    //       with a safe reason.
  }
}
