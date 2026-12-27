/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/lesson-source.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-09
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-003-BE-09 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class PublishedLessonSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use InMemoryLessonSource.
 * @dependencies InMemoryLessonSource (ST-CUS03-003-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface PublishedLessonSourcePort {

  /**
   * @story US-CUS03-003  @contract none  @subtask ST-CUS03-003-BE-09
   * In plain words: contract of readPublished: input, answer and refusals as in the register of LLD section 3 (Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use ...
   * @dependencies InMemoryLessonSource (ST-CUS03-003-BE-10)
   */
  // TODO: Contract of readPublished: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over PublishedLessonReader.openPublished of EPIC-CNT-01; tests use
  //       InMemoryLessonSource.).
  readPublished(): unknown;
}
