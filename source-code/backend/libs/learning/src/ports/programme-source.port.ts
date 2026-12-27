/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-source.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-08
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-001-BE-08 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented once over the published stages of EPIC-CNT-01; tests of any epic use InMemoryProgrammeSource.
 * @dependencies InMemoryProgrammeSource (ST-CUS03-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ProgrammeSourcePort {

  /**
   * @story US-CUS03-001  @contract none  @subtask ST-CUS03-001-BE-08
   * In plain words: contract of readPublished: input, answer and refusals as in the register of LLD section 3 (Implemented once over the published stages of EPIC-CNT-01; tests of any epic use ...
   * @dependencies InMemoryProgrammeSource (ST-CUS03-001-BE-09)
   */
  // TODO: Contract of readPublished: input, answer and refusals as in the register of LLD section 3
  //       (Implemented once over the published stages of EPIC-CNT-01; tests of any epic use
  //       InMemoryProgrammeSource.).
  readPublished(): unknown;
}
