/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/features/programme/services/progress.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-011-FE-04
 * @story US-CUS02-011
 * @contract API-PRG-02, API-PRG-04
 * @slice 11  @action new  @kind api
 * @hf   (states: )
 */

/**
 * Class RTM: ST-CUS02-011-FE-04 | US-CUS02-011 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class ProgressApi
 * In plain words: Client of one contract; it calls the shared client and maps the answer. Others use it: The one client of the two progress contracts; the lesson, home and quiz screens call it.
 * @dependencies OfflineAnswerQueue (ST-CUS02-011-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressApi {

  /**
   * @story US-CUS02-011  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-011-FE-04
   * In plain words: reads the progress
   * @dependencies none
   */
  read(): void {
    // TODO: GET API-PRG-02 through the shared request layer; return stage and tip states only.
  }

  /**
   * @story US-CUS02-011  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-011-FE-04
   * In plain words: saves one tip or step
   * @dependencies OfflineAnswerQueue (ST-CUS02-011-FE-01)
   */
  save(): void {
    // TODO: PUT API-PRG-04 with an Idempotency-Key made once per action and kept for a retry; offline
    //       goes to OfflineAnswerQueue.
  }
}
