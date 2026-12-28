/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/stage-completion.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-011-FE-06
 * @story US-CUS03-011
 * @contract API-PRG-06
 * @slice 11  @action new  @kind api
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */

/**
 * Class RTM: ST-CUS03-011-FE-06 | US-CUS03-011 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletionClient {

  /**
   * @story US-CUS03-011  @contract API-PRG-06  @subtask ST-CUS03-011-FE-06
   * In plain words: reads the stage summary
   * @dependencies none
   */
  getCompletion(): void {
    // TODO: GET API-PRG-06 for the stage id; a 409 is returned as 'not complete'.
  }
}
