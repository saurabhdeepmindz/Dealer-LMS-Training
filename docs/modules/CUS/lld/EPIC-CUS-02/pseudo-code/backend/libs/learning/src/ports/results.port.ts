/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-08
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS02-004-BE-08 | US-CUS02-004 | API-PRG-02 | criteria none of its own (platform controls apply)
 * @class ResultsPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the assessment epic (scores) and the reward epic (rewards).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ResultsPort {

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-08
   * In plain words: contract of scoresFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the assessment epic (scores) and the reward epic (rewards).).
   * @dependencies none
   */
  // TODO: Contract of scoresFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the assessment epic (scores) and the reward epic (rewards).).
  scoresFor(): unknown;

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-08
   * In plain words: contract of rewardsFor: input, answer and refusals as in the register of LLD section 3 (Implemented by the assessment epic (scores) and the reward epic (rewards).).
   * @dependencies none
   */
  // TODO: Contract of rewardsFor: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the assessment epic (scores) and the reward epic (rewards).).
  rewardsFor(): unknown;
}
