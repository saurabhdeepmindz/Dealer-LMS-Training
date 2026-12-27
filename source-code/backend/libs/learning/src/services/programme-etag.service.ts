/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-etag.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-06
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-001-BE-06 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeEtag
 * In plain words: Does one job of the story: platform serves the programme: stages, parts and order, the same for every customer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeEtag {

  /**
   * @story US-CUS03-001  @contract none  @subtask ST-CUS03-001-BE-06
   * In plain words: makes the entity tag of a programme version
   * @dependencies none
   */
  forVersion(): void {
    // TODO: Hash the tenant id, the published version and the module switches into a strong tag.
  }

  /**
   * @story US-CUS03-001  @contract none  @subtask ST-CUS03-001-BE-06
   * In plain words: compares a tag from the request
   * @dependencies none
   */
  matches(): void {
    // TODO: Compare the If-None-Match value with the current tag; equal means answer 304 with no body.
  }
}
