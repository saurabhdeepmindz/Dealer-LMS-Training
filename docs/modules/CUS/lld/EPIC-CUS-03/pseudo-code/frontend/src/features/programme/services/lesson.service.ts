/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/services/lesson.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-009-FE-09
 * @story US-CUS03-009
 * @contract API-PRG-03
 * @slice 9  @action new  @kind api
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

/**
 * Class RTM: ST-CUS03-009-FE-09 | US-CUS03-009 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonClient
 * In plain words: Client of one contract; it calls the shared client and maps the answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonClient {

  /**
   * @story US-CUS03-009  @contract API-PRG-03  @subtask ST-CUS03-009-FE-09
   * In plain words: reads one lesson
   * @dependencies none
   */
  getLesson(): void {
    // TODO: GET API-PRG-03 with the lesson id and the model id; return tips, pictures, alternative
    //       texts.
  }
}
