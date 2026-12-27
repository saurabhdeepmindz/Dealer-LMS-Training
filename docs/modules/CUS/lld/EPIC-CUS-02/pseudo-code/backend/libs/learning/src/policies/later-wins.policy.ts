/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/policies/later-wins.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-005-BE-05
 * @story US-CUS02-005
 * @contract API-PRG-04
 * @slice 5  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS02-005-BE-05 | US-CUS02-005 | API-PRG-04 | criteria none of its own (platform controls apply)
 * @class LaterWinsPolicy
 * In plain words: Keeps one rule of the story (platform saves progress after every step) in one small place, so that the services stay short.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LaterWinsPolicy {

  /**
   * @story US-CUS02-005  @contract API-PRG-04  @subtask ST-CUS02-005-BE-05
   * In plain words: keeps the later saved of two saves of one lesson
   * @dependencies none
   */
  resolve(): void {
    // TODO: 1 Compare the saved-at time of the stored row with the incoming save of the same lesson.
    // TODO: 2 The later one is kept; a lesson already done never goes back to started (suggested, open
    //       point P-7 of the stories).
    // TODO: 3 Return the row to keep; the caller writes it inside its transaction.
  }
}
