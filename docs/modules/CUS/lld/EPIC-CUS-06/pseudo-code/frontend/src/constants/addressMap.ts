/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/constants/addressMap.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-010-FE-12
 * @story US-CUS06-010
 * @contract none
 * @slice 10  @action extend  @kind lib
 * @hf HF-CUS-11-assessment-introduction.html  (states: main, quiz-in-progress, quiz-already-passed)
 */

/**
 * Class RTM: ST-CUS06-010-FE-12 | US-CUS06-010 | none | criteria none of its own (platform controls apply)
 * @class AddressMap
 * In plain words: The one list of customer screen addresses.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AddressMap {

  /**
   * @story US-CUS06-010  @contract none  @subtask ST-CUS06-010-FE-12
   * In plain words: adds the five quiz addresses
   * @dependencies none
   */
  routes(): void {
    // TODO: 1 Add quiz, quiz/[number], quiz/review and quiz/result to ROUTES (F18) (the fifth is the
    //       result route for both outcomes); a component never writes an address as text.
    // TODO: 2 (suggested) menu group name quiz, to confirm.
  }
}
