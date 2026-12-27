/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/components/UnavailableNotice/UnavailableNotice.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-009-FE-05
 * @story US-CUS04-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-09-assistant-card-expanded.html  (states: main, speech-not-available-text-only, no-questions-asked-yet, hindi-transcript)
 */

/**
 * Class RTM: ST-CUS04-009-FE-05 | US-CUS04-009 | none | criteria none of its own (platform controls apply)
 * @class UnavailableNotice
 * In plain words: The notice 'Speech is not available on this device' shown when reading aloud is not possible.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function UnavailableNotice(): unknown {

  /**
   * @story US-CUS04-009  @contract none  @subtask ST-CUS04-009-FE-05
   * In plain words: draws the notice
   * @dependencies none
   */
  function render(): void {
    // TODO: Show the text from UseText; the transcript lines stay visible so that the customer can
    //       read.
  }
}
