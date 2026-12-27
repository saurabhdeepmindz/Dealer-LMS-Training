/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/frontend/src/features/assistant/utils/window-state-machine.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-010-FE-08
 * @story US-CUS04-010
 * @contract none
 * @slice 10  @action new  @kind lib
 * @hf HF-CUS-10-avatar-conversation-window.html  (states: first-view, answer-finished, other-states-23)
 */

/**
 * Class RTM: ST-CUS04-010-FE-08 | US-CUS04-010 | none | criteria none of its own (platform controls apply)
 * @class WindowStateMachine
 * In plain words: Holds which of the 25 window states is shown and the label of each.
 * @dependencies WindowStateCards (ST-CUS04-014-FE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WindowStateMachine {

  /**
   * @story US-CUS04-010  @contract none  @subtask ST-CUS04-010-FE-08
   * In plain words: moves to the next state
   * @dependencies none
   */
  next(): void {
    // TODO: 1 Take the current state and an event (open, listening, sent, waiting after 3, 8, 15 or 30
    //       seconds, answered, refused, failed, closed) and return the next state.
    // TODO: 2 An event that is not allowed from the current state leaves the state as it is.
  }

  /**
   * @story US-CUS04-010  @contract none  @subtask ST-CUS04-010-FE-08
   * In plain words: gives the label of a state
   * @dependencies WindowStateCards (ST-CUS04-014-FE-03)
   */
  stateLabel(): void {
    // TODO: Return the text key of the state line for a state; the window and the review page
    //       WindowStateCards read the same list.
  }
}
