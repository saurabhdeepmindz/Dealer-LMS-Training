/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-lesson-reader.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-16
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-003-BE-16 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class ContentLessonReader
 * In plain words: Does one job of the story: platform serves a lesson with its tips, pictures and clips in the customer's language.
 * @dependencies ContentProgrammeSource (ST-CUS03-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentLessonReader {

  /**
   * @story US-CUS03-003  @contract none  @subtask ST-CUS03-003-BE-16
   * In plain words: finds a lesson of the tenant for the progress save
   * @dependencies ContentProgrammeSource (ST-CUS03-001-BE-10)
   */
  find(): void {
    // TODO: 1 Read the published lesson through ContentProgrammeSource by tenant and lesson id.
    // TODO: 2 Return the lesson and its stage; a lesson of another tenant or not published returns
    //       none.
  }
}
