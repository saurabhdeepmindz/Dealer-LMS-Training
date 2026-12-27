/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/frontend/src/features/certificates/components/ShareFallbackNotice/ShareFallbackNotice.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-008-FE-03
 * @story US-CUS07-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-18-share-the-certificate.html  (states: main, no-app-to-share-with, sharing-cancelled)
 */

/**
 * Class RTM: ST-CUS07-008-FE-03 | US-CUS07-008 | none | criteria none of its own (platform controls apply)
 * @class ShareFallbackNotice
 * In plain words: The notice shown when the phone has no app to share with.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ShareFallbackNotice(): unknown {

  /**
   * @story US-CUS07-008  @contract none  @subtask ST-CUS07-008-FE-03
   * In plain words: the notice shown when the phone has no app to share with
   * @dependencies none
   */
  function render(): void {
    // TODO: 1 Show the message and a Copy link button that copies the check link given by the API;
    //       confirm with a short note.
    // TODO: 2 (suggested) also offer the PDF download, as the epic says; to confirm.
  }
}
