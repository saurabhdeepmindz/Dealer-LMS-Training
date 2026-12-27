/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-06
 * @story US-CUS02-004
 * @contract API-PRG-02, API-PRG-04
 * @slice 4  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS02-004-BE-06 | US-CUS02-004 | API-PRG-02, API-PRG-04 | criteria none of its own (platform controls apply)
 * @class StageStatePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save calls refresh.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StageStatePort {

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-06
   * In plain words: contract of statesFor: input, answer and refusals as in the register of LLD section 3 (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save ...
   * @dependencies none
   */
  // TODO: Contract of statesFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save
  //       calls refresh.).
  statesFor(): unknown;

  /**
   * @story US-CUS02-004  @contract API-PRG-02, API-PRG-04  @subtask ST-CUS02-004-BE-06
   * In plain words: contract of refresh: input, answer and refusals as in the register of LLD section 3 (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save ...
   * @dependencies none
   */
  // TODO: Contract of refresh: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by StageProgressService of EPIC-CUS-03 (written); the read calls statesFor, the save
  //       calls refresh.).
  refresh(): unknown;
}
