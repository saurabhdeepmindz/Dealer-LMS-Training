/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/programme.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-008-FE-11
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind api
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */

/**
 * Class RTM: ST-CUS03-008-FE-11 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeClient {

  /**
   * @story US-CUS03-008  @contract API-PRG-01  @subtask ST-CUS03-008-FE-11
   * In plain words: reads the stage list
   * @dependencies none
   */
  getProgramme(): void {
    // TODO: GET API-PRG-01 with the entity tag; a 304 keeps the cached list.
  }
}
