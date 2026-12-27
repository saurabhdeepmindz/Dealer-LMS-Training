/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/store/registration-draft.store.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-008-FE-10
 * @story US-CUS01-008
 * @contract none
 * @slice 8  @action new  @kind store
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

/**
 * Class RTM: ST-CUS01-008-FE-10 | US-CUS01-008 | none | criteria none of its own (platform controls apply)
 * @class RegistrationDraftStore
 * In plain words: Keeps what the customer typed while they read the consent screen.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RegistrationDraftStore {

  /**
   * @story US-CUS01-008  @contract none  @subtask ST-CUS01-008-FE-10
   * In plain words: saves the draft
   * @dependencies none
   */
  save(): void {
    // TODO: Keep name, number and choices in browser memory only (never in storage that outlives the
    //       tab).
  }

  /**
   * @story US-CUS01-008  @contract none  @subtask ST-CUS01-008-FE-10
   * In plain words: reads the draft
   * @dependencies none
   */
  read(): void {
    // TODO: Return the draft or nothing.
  }

  /**
   * @story US-CUS01-008  @contract none  @subtask ST-CUS01-008-FE-10
   * In plain words: clears the draft
   * @dependencies none
   */
  clear(): void {
    // TODO: Forget the draft at sign-in and at session end.
  }
}
