/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/content-programme-source.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-10
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-001-BE-10 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ContentProgrammeSource
 * In plain words: Does one job of the story: platform serves the programme: stages, parts and order, the same for every customer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentProgrammeSource {

  /**
   * @story US-CUS03-001  @contract none  @subtask ST-CUS03-001-BE-10
   * In plain words: reads the published programme of the tenant
   * @dependencies none
   */
  readPublished(): void {
    // TODO: 1 Read the published stages (StageReader.listForTenant) and the published lessons
    //       (PublishedLessonReader.listPublished) of EPIC-CNT-01 for the tenant.
    // TODO: 2 Return stages in order with their lesson ids and the published version number; nothing
    //       else.
  }
}
