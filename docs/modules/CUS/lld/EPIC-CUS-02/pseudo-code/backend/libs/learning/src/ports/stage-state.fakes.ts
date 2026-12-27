/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/stage-state.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-07
 * @story US-CUS02-004
 * @contract none (test)
 * @slice 4  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS02-004-BE-07 | US-CUS02-004 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryStageState
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for tests until the stage service is built.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryStageState {

  /**
   * @story US-CUS02-004  @contract none (test)  @subtask ST-CUS02-004-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  statesFor(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS02-004  @contract none (test)  @subtask ST-CUS02-004-BE-07
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  refresh(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-CUS02-004  @contract none (test)  @subtask ST-CUS02-004-BE-07
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
