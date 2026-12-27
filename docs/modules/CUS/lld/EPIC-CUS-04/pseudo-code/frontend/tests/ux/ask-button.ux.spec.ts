/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/tests/ux/ask-button.ux.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-008-IN-01
 * @story US-CUS04-008
 * @contract none
 * @slice 8  @action new  @kind test
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html, HF-CUS-10-avatar-conversation-window.html  (states: ask-button, ask-button, ask-button, ask-button, hidden-states)
 */

/**
 * Class RTM: ST-CUS04-008-IN-01 | US-CUS04-008 | none | criteria none of its own (platform controls apply)
 * @class AskButtonUxSpec
 * In plain words: A test (Playwright and axe) that checks the Ask button on every signed-in screen.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AskButtonUxSpec {

  /**
   * @story US-CUS04-008  @contract none  @subtask ST-CUS04-008-IN-01
   * In plain words: runs the UX cases of the screen
   * @dependencies none
   */
  run(): void {
    // TODO: 1 The button shows on the home and lesson screens and is hidden on consent, code, error
    //       screens and inside the window; tapping it opens the window and Close returns to the same place.
    // TODO: 2 One case per state drawn on the HF page (UX-CUS-nn-state ids of the sub-task document),
    //       at 390 px and 1440 px, in English and Hindi, with an axe check and no overlap of boxes.
  }
}
